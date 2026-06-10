import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsageLog } from '../schema/usage-log.schema';
import { UsageService } from './usage.service';
import { UsageFlushJob } from './usage-flush.job';

@Module({
  imports: [ConfigModule, TypeOrmModule.forFeature([UsageLog])],
  providers: [UsageService, UsageFlushJob],
  exports: [UsageService],
})
export class UsageModule {}
