import {
    Body,
    Controller,
    Headers,
    NotFoundException,
    Post,
    Req,
    UnauthorizedException,
  } from '@nestjs/common';
  import { KeysService } from '../keys/keys.service';
  import { InjectRepository } from '@nestjs/typeorm';
  import { Repository } from 'typeorm';
  import { ApiEntity } from '../schema/api.schema';
  import { RateLimitService } from '../rate-limit/rate-limit.service';
  import { UsageService } from '../usage/usage.service';
  
  @Controller('invoke')
  export class GatewayController {
    constructor(
      private readonly keysService: KeysService,
      private readonly rateLimitService: RateLimitService,
      private readonly usageService: UsageService,
      @InjectRepository(ApiEntity)
      private readonly apiRepo: Repository<ApiEntity>,
    ) {}
  
    // Public invocation endpoint protected by API key.
    @Post(':slug')
    async invoke(
      @Req() req: any,
      @Headers('x-api-key') apiKeyValue: string,
      @Body() body: any,
    ) {
      const start = Date.now();
  
      if (!apiKeyValue) {
        throw new UnauthorizedException('Missing x-api-key');
      }
  
      const key = await this.keysService.findByRawKey(apiKeyValue);
      if (!key) {
        throw new UnauthorizedException('Invalid API key');
      }
  
      const api = await this.apiRepo.findOne({
        where: { id: key.apiId, companyId: key.companyId, slug: req.params.slug },
      });
  
      if (!api) {
        throw new NotFoundException('API not found');
      }
  
      const limit = key.rateLimitOverride ?? api.defaultRateLimit;
      const windowSec = key.windowSecOverride ?? api.defaultWindowSec;
  
      await this.rateLimitService.consume(key.id, limit, windowSec);
  
      let statusCode = 200;
  
      // Keep proxying simple for interview use.
      let payload: any = { ok: true, message: 'Invocation accepted' };
      if (api.targetUrl) {
        const upstream = await fetch(api.targetUrl, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(body ?? {}),
        });
        statusCode = upstream.status;
        payload = await upstream.json().catch(() => ({ ok: upstream.ok }));
      }
  
      await this.usageService.enqueue({
        companyId: key.companyId,
        apiId: api.id,
        apiKeyId: key.id,
        statusCode,
        latencyMs: Date.now() - start,
        method: 'POST',
        path: `/invoke/${api.slug}`,
      });
  
      return payload;
    }
  }
  