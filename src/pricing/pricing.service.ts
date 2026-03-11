import { Injectable } from '@nestjs/common';

@Injectable()
export class PricingService {

  calculatePrice(data: any) {

    const mrp = Number(data.mrp);
    const usageMonths = Number(data.usageMonths);
    const condition = data.condition;

    let depreciation = usageMonths * 0.02;

    if (condition === "Excellent") {
      depreciation += 0.05;
    }

    if (condition === "Good") {
      depreciation += 0.10;
    }

    if (condition === "Average") {
      depreciation += 0.20;
    }

    const estimatedPrice = mrp * (1 - depreciation);

    return {
      suggestedPrice: Math.round(estimatedPrice),
      minPrice: Math.round(estimatedPrice * 0.95),
      maxPrice: Math.round(estimatedPrice * 1.05)
    };

  }

}