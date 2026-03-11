import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

import { Order } from './order.entity';

import { Escrow } from './escrow.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, Escrow])],
  providers: [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule {}