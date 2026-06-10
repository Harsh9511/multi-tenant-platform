import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsageLog } from '../schema/usage-log.schema';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(UsageLog)
    private readonly usageRepo: Repository<UsageLog>,
  ) {}

  // Return usage grouped by API for a tenant.
  async usageByApi(companyId: string) {
    return this.usageRepo
      .createQueryBuilder('u')
      .select('u.apiId', 'apiId')
      .addSelect('COUNT(*)', 'totalRequests')
      .addSelect('AVG(u.latencyMs)', 'avgLatencyMs')
      .where('u.companyId = :companyId', { companyId })
      .groupBy('u.apiId')
      .orderBy('COUNT(*)', 'DESC')
      .getRawMany();
  }

  // Return status code breakdown for a tenant.
  async statusBreakdown(companyId: string) {
    return this.usageRepo
      .createQueryBuilder('u')
      .select('u.statusCode', 'statusCode')
      .addSelect('COUNT(*)', 'count')
      .where('u.companyId = :companyId', { companyId })
      .groupBy('u.statusCode')
      .orderBy('u.statusCode', 'ASC')
      .getRawMany();
  }
}
