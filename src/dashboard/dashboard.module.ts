import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

import { Listing } from '../listings/listing.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Listing])],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}