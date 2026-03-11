import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../users/user.entity';
import { Listing } from '../listings/listing.entity';
import { Order } from '../orders/order.entity';
import { Dispute } from '../disputes/dispute.entity';

@Injectable()
export class AnalyticsService {

  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Listing)
    private listingRepo: Repository<Listing>,

    @InjectRepository(Order)
    private orderRepo: Repository<Order>,

    @InjectRepository(Dispute)
    private disputeRepo: Repository<Dispute>,
  ) {}

  async getDashboardStats() {

    const totalUsers = await this.userRepo.count();

    const totalListings = await this.listingRepo.count();

    const approvedListings = await this.listingRepo.count({
      where: { status: "approved" }
    });

    const pendingListings = await this.listingRepo.count({
      where: { status: "pending_admin_review" }
    });

    const rejectedListings = await this.listingRepo.count({
      where: { status: "rejected" }
    });

    const totalOrders = await this.orderRepo.count();

    const openDisputes = await this.disputeRepo.count({
      where: { status: "open" }
    });

    return {
      totalUsers,
      totalListings,
      approvedListings,
      pendingListings,
      rejectedListings,
      totalOrders,
      openDisputes
    };

  }

}