import { Controller, Get, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller('analytics')
export class AnalyticsController {

  constructor(private analyticsService: AnalyticsService) {}

  @Get('dashboard')
  @Roles('admin')
  @UseGuards(RolesGuard)
  getDashboard() {
    return this.analyticsService.getDashboardStats();
  }

}