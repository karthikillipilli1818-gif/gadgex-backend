import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Listing } from '../listings/listing.entity';
import { RankingService } from '../ranking/ranking.service';

@Injectable()
export class MarketplaceService {

  constructor(
    @InjectRepository(Listing)
    private listingRepo: Repository<Listing>,

    private rankingService: RankingService
  ) {}

  async getMarketplace() {

    const listings = await this.listingRepo.find();

    const rankedListings = listings.map(listing => {

      const score = this.rankingService.calculateRanking({
        sellerTrust: listing.sellerTrust,
        conditionScore: listing.conditionScore,
        priceFairness: listing.priceFairness,
        demand: listing.demand
      });

      return {
        ...listing,
        rankingScore: score
      };

    });

    rankedListings.sort((a, b) => b.rankingScore - a.rankingScore);

    return rankedListings;

  }

}