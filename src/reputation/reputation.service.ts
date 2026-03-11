import { Injectable } from '@nestjs/common';

@Injectable()
export class ReputationService {

  calculateTrustScore(user: any) {

    let score = 50;

    if (user.aadhaarVerified) {
      score += 20;
    }

    score += user.successfulListings * 2;
    score -= user.rejectedListings * 2;

    if (user.totalRatings > 0) {
      const avgRating = user.ratingSum / user.totalRatings;
      score += avgRating * 3;
    }

    if (score > 100) score = 100;
    if (score < 0) score = 0;

    return {
      trustScore: score,
      level: this.getLevel(score)
    };

  }

  getLevel(score: number) {

    if (score >= 90) return "Elite Seller";
    if (score >= 70) return "Trusted Seller";
    if (score >= 50) return "Normal Seller";

    return "Risky Seller";
  }

}