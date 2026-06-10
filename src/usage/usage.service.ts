import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsageLog } from '../schema/usage-log.schema';

@Injectable()
export class UsageService {
  private readonly redis: Redis;
  private readonly queueKey = 'usage:events';

  constructor(
    private readonly config: ConfigService,
    @InjectRepository(UsageLog)
    private readonly usageRepo: Repository<UsageLog>,
  ) {
    this.redis = new Redis({
      host: this.config.get<string>('REDIS_HOST'),
      port: Number(this.config.get<string>('REDIS_PORT')),
    });
  }

  // Push a usage event to Redis for async persistence.
  async enqueue(event: Record<string, any>) {
    await this.redis.rpush(this.queueKey, JSON.stringify(event));
  }

  // Flush a small batch from Redis into Postgres.
  async flushBatch(batchSize = 100) {
    const events: UsageLog[] = [];

    for (let i = 0; i < batchSize; i++) {
      const raw = await this.redis.lpop(this.queueKey);
      if (!raw) break;
      events.push(this.usageRepo.create(JSON.parse(raw) as UsageLog));
    }

    if (events.length) {
      await this.usageRepo.save(events);
    }

    return events.length;
  }
}
