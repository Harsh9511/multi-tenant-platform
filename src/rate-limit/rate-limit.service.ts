import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import Redis from 'ioredis';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class RateLimitService {
  private readonly redis: Redis;

  constructor(private readonly config: ConfigService) {
    this.redis = new Redis({
      host: this.config.get<string>('REDIS_HOST'),
      port: Number(this.config.get<string>('REDIS_PORT')),
    });
  }

  // Enforce a sliding window rate limit per API key.
  async consume(keyId: string, limit: number, windowSec: number) {
    const now = Date.now();
    const redisKey = `rl:${keyId}`;
    const windowStart = now - windowSec * 1000;

    const pipeline = this.redis.multi();
    pipeline.zremrangebyscore(redisKey, 0, windowStart);
    pipeline.zadd(redisKey, now, `${now}-${Math.random()}`);
    pipeline.zcard(redisKey);
    pipeline.expire(redisKey, windowSec);

    const result = await pipeline.exec();
    const count = Number(result?.[2]?.[1] ?? 0);

    if (count > limit) {
      throw new HttpException('Rate limit exceeded', HttpStatus.TOO_MANY_REQUESTS);
    }

    return {
      allowed: true,
      remaining: Math.max(limit - count, 0),
    };
  }
}
