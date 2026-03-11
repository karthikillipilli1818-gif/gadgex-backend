import { Injectable } from '@nestjs/common';

@Injectable()
export class TrustService {

  calculateTrust(data: any) {

    let score = 50;

    score += data.reputation || 0;
    score += data.reviews * 2 || 0;
    score += data.orders * 3 || 0;

    if (data.fraudFlags) {
      score -= 30;
    }

    if (data.aiInspectionScore) {
      score += data.aiInspectionScore / 10;
    }

    return score;
  }

}