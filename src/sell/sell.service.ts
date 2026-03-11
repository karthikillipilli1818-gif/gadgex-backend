import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Listing } from '../listings/listing.entity';

@Injectable()
export class SellService {

  constructor(
    @InjectRepository(Listing)
    private listingRepo: Repository<Listing>,
  ) {}

 async createSellListing(data: any) {

  const listing = this.listingRepo.create({
    userId: data.userId,
    brand: data.brand,
    series: data.series,
    model: data.model,
    storage: data.storage,
    device: data.device,   // ⭐ ADD THIS
    condition: data.condition,
    price: data.price,
    status: "pending"
  });

  return this.listingRepo.save(listing);
}

}