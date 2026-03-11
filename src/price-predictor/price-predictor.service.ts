import { Injectable } from '@nestjs/common';

@Injectable()
export class PricePredictorService {

  predictPrice(data: any) {

    let basePrice = data.originalPrice || 0;

    const age = data.usageMonths || 0;
    const condition = data.condition || "Good";
    const storage = data.storage || "128GB";

    // depreciation
    basePrice = basePrice * (1 - (age * 0.015));

    // condition adjustment
    if (condition === "Excellent") {
      basePrice *= 1.05;
    }

    if (condition === "Good") {
      basePrice *= 0.95;
    }

    if (condition === "Damaged") {
      basePrice *= 0.7;
    }

    // storage adjustment
    if (storage === "256GB") {
      basePrice *= 1.08;
    }

    if (storage === "512GB") {
      basePrice *= 1.15;
    }

    if (basePrice < 1000) basePrice = 1000;

    return {
      predictedPrice: Math.round(basePrice),
      recommendation: "Suggested resale price based on condition and usage"
    };

  }

}