import { Controller, Get } from '@nestjs/common';
import { RecommendationService } from './recommendation.service';

@Controller('recommendations')
export class RecommendationController {

  constructor(private recommendationService: RecommendationService) {}

  @Get()
  getRecommendations() {

    const mockListings = [
      { id: 1, price: 30000 },
      { id: 2, price: 25000 },
      { id: 3, price: 20000 },
      { id: 4, price: 18000 },
      { id: 5, price: 15000 }
    ];

    return this.recommendationService.generateRecommendations(mockListings);

  }

}