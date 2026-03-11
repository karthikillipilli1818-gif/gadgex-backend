import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Offer } from './offer.entity';

@Injectable()
export class OffersService {

  constructor(
    @InjectRepository(Offer)
    private offerRepo: Repository<Offer>,
  ) {}

  async createOffer(data: any) {

    const offer = this.offerRepo.create(data);
    return this.offerRepo.save(offer);

  }

  async getListingOffers(listingId: number) {

    return this.offerRepo.find({
      where: { listingId }
    });

  }

}