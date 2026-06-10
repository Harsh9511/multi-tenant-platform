import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GatewayController } from './gateway.controller';
import { ApiEntity } from '../schema/api.schema';
import { KeysModule } from '../keys/keys.module';
import { RateLimitModule } from '../rate-limit/rate-limit.module';
import { UsageModule } from '../usage/usage.module';

@Module({
  imports: [TypeOrmModule.forFeature([ApiEntity]), KeysModule, RateLimitModule, UsageModule],
  controllers: [GatewayController],
})
export class GatewayModule {}
