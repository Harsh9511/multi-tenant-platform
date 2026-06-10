import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { UsageService } from './usage.service';

@Injectable()
export class UsageFlushJob {
  private readonly logger = new Logger(UsageFlushJob.name);

  constructor(private readonly usageService: UsageService) {}

  // Periodically move buffered usage events into Postgres.
  @Cron('*/10 * * * * *')
  async handle() {
    const count = await this.usageService.flushBatch(200);
    if (count > 0) {
      this.logger.log(`Flushed ${count} usage events`);
    }
  }
}
