import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '../common/enums/role.enum';

@Controller('analytics')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  // View per-API usage.
  @Get('usage-by-api')
  @Roles(Role.OWNER, Role.ADMIN, Role.VIEWER)
  usageByApi(@Req() req: any) {
    return this.analyticsService.usageByApi(req.user.companyId);
  }

  // View status code distribution.
  @Get('status-breakdown')
  @Roles(Role.OWNER, Role.ADMIN, Role.VIEWER)
  statusBreakdown(@Req() req: any) {
    return this.analyticsService.statusBreakdown(req.user.companyId);
  }
}
