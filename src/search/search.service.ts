import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Listing } from '../listings/listing.entity';

@Injectable()
export class SearchService {

  constructor(
    @InjectRepository(Listing)
    private listingRepo: Repository<Listing>,
  ) {}

  async search(filters: any) {

    const query = this.listingRepo
  .createQueryBuilder('listing')
  .where("listing.status = :status", { status: "approved" });

    if (filters.brand) {
      query.andWhere("listing.brand = :brand", { brand: filters.brand });
    }

    if (filters.device) {
      query.andWhere("listing.device ILIKE :device", { device: `%${filters.device}%` });
    }

    if (filters.maxPrice) {
      query.andWhere("listing.price <= :maxPrice", { maxPrice: filters.maxPrice });
    }

    if (filters.condition) {
      query.andWhere("listing.condition = :condition", { condition: filters.condition });
    }

    return query.getMany();
  }

}