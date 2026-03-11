import { Injectable } from '@nestjs/common';

@Injectable()
export class DemandService {

  predictDemand(data: any) {

    let demandScore = 50;

    if (data.brand === "Apple") demandScore += 20;
    if (data.brand === "Samsung") demandScore += 10;

    if (data.condition === "excellent") demandScore += 15;
    if (data.condition === "good") demandScore += 10;

    if (data.storage >= 128) demandScore += 5;

    if (data.price < data.marketPrice) demandScore += 10;

    let demandLevel = "LOW";
    let sellDays = 10;

    if (demandScore >= 80) {
      demandLevel = "HIGH";
      sellDays = 3;
    }
    else if (demandScore >= 60) {
      demandLevel = "MEDIUM";
      sellDays = 6;
    }

    return {
      demandLevel,
      sellProbability: demandScore,
      estimatedSellDays: sellDays,
      recommendedPrice: data.marketPrice * 0.95
    };

  }

}