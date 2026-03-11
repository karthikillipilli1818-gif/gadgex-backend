import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Order } from './order.entity';
import { Escrow } from './escrow.entity';

@Injectable()
export class OrdersService {

  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,

    @InjectRepository(Escrow)
    private escrowRepo: Repository<Escrow>,
  ) {}

  async createOrder(data: any) {

    const order = this.orderRepo.create(data);
    const savedOrder: any = await this.orderRepo.save(order);

    const escrow = this.escrowRepo.create({
      orderId: savedOrder.id,
      buyerId: data.buyerId,
      sellerId: data.sellerId,
      amount: data.amount,
      status: "held"
    });

    await this.escrowRepo.save(escrow);

    return savedOrder;

  }

  async releaseEscrow(orderId: number) {

    const escrow = await this.escrowRepo.findOne({
      where: { orderId }
    });

    if (!escrow) {
      return { message: "Escrow not found" };
    }

    escrow.status = "released";

    return this.escrowRepo.save(escrow);

  }

  async refundEscrow(orderId: number) {

    const escrow = await this.escrowRepo.findOne({
      where: { orderId }
    });

    if (!escrow) {
      return { message: "Escrow not found" };
    }

    escrow.status = "refunded";

    return this.escrowRepo.save(escrow);

  }

  async getOrders() {
    return this.orderRepo.find();
  }

}