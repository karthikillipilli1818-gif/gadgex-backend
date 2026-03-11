import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Listing } from '../listings/listing.entity';

@Injectable()
export class DashboardService {

  constructor(
    @InjectRepository(Listing)
    private listingRepo: Repository<Listing>,
  ) {}

  async getUserDashboard(userId: number) {

    const listings = await this.listingRepo.find({
      where: { userId: Number(userId) }
    });

    const pending = listings.filter(l => l.status === "pending");
    const approved = listings.filter(l => l.status === "approved");
    const rejected = listings.filter(l => l.status === "rejected");

    return {
      totalListings: listings.length,
      pendingListings: pending,
      approvedListings: approved,
      rejectedListings: rejected
    };

  }

}