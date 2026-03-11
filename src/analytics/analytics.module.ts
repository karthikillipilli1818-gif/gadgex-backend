import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';

import { User } from '../users/user.entity';
import { Listing } from '../listings/listing.entity';
import { Order } from '../orders/order.entity';
import { Dispute } from '../disputes/dispute.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Listing,
      Order,
      Dispute
    ])
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}