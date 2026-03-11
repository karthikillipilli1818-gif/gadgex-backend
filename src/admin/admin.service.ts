import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Listing } from '../listings/listing.entity';
import { User } from '../users/user.entity';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class AdminService {

  constructor(
    @InjectRepository(Listing)
    private listingRepo: Repository<Listing>,

    @InjectRepository(User)
    private userRepo: Repository<User>,

    private notificationsService: NotificationsService,
  ) {}

  getPendingListings() {
    return this.listingRepo.find({
      where: { status: "pending_admin_review" }
    });
  }

  async approveListing(id: number) {

    const listing = await this.listingRepo.findOne({
      where: { id: Number(id) }
    });

    if (!listing) {
      return { message: "Listing not found" };
    }

    listing.status = "approved";
    await this.listingRepo.save(listing);

    const user = await this.userRepo.findOne({
      where: { id: listing.userId }
    });

    if (user) {
      user.successfulListings += 1;
      user.trustScore += 5;
      await this.userRepo.save(user);
    }

    await this.notificationsService.createNotification(
      listing.userId,
      "Your listing has been approved and is now live on Gadgex."
    );

    return {
      message: "Listing approved",
      listing
    };

  }

  async rejectListing(id: number) {

    const listing = await this.listingRepo.findOne({
      where: { id: Number(id) }
    });

    if (!listing) {
      return { message: "Listing not found" };
    }

    listing.status = "rejected";
    await this.listingRepo.save(listing);

    const user = await this.userRepo.findOne({
      where: { id: listing.userId }
    });

    if (user) {
      user.rejectedListings += 1;
      user.trustScore -= 3;
      await this.userRepo.save(user);
    }

    await this.notificationsService.createNotification(
      listing.userId,
      "Your listing was rejected by admin."
    );

    return {
      message: "Listing rejected",
      listing
    };

  }

}