import { Injectable } from '@nestjs/common';

@Injectable()
export class ScamDetectionService {

  async analyzeListing(data: any) {

    const issues: string[] = [];

    if (data.price && data.price < 2000) {
      issues.push("Price too low");
    }

    if (!data.imei || data.imei.length !== 15) {
      issues.push("Invalid IMEI");
    }

    if (data.usageMonths && data.usageMonths > 72) {
      issues.push("Device too old");
    }

    if (issues.length > 0) {
      return {
        scamDetected: true,
        issues
      };
    }

    return {
      scamDetected: false
    };

  }

}