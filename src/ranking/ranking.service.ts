import { Injectable } from '@nestjs/common';

@Injectable()
export class RankingService {

  calculateRanking(data: any) {

    const sellerTrust = data.sellerTrust || 50;
    const conditionScore = data.conditionScore || 70;
    const priceFairness = data.priceFairness || 60;
    const demand = data.demand || 50;

    const score =
      sellerTrust * 0.3 +
      conditionScore * 0.3 +
      priceFairness * 0.2 +
      demand * 0.2;

    return Math.round(score);

  }

}