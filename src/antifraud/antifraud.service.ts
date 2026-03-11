import { Injectable } from '@nestjs/common';

@Injectable()
export class AntifraudService {

  analyzeUserBehavior(data: any) {

    let riskScore = 0;
    const flags: string[] = [];

    if (data.listingsToday > 10) {
      riskScore += 30;
      flags.push("Too many listings");
    }

    if (data.disputes > 3) {
      riskScore += 25;
      flags.push("High dispute rate");
    }

    if (data.duplicateImeis > 0) {
      riskScore += 40;
      flags.push("Duplicate IMEI listings");
    }

    if (data.averagePrice < 1000) {
      riskScore += 20;
      flags.push("Suspiciously low prices");
    }

    let riskLevel = "Low";

    if (riskScore > 60) riskLevel = "High";
    else if (riskScore > 30) riskLevel = "Medium";

    return {
      riskScore,
      riskLevel,
      flags
    };

  }

}