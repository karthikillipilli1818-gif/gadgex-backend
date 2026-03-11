import { Injectable } from '@nestjs/common';

@Injectable()
export class RecommendationService {

  generateRecommendations(listings: any[]) {

    const trending = listings.slice(0, 5);

    const bestDeals = listings
      .sort((a, b) => a.price - b.price)
      .slice(0, 5);

    return {
      trendingListings: trending,
      bestDeals: bestDeals
    };

  }

}