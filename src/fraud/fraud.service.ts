import { Injectable } from '@nestjs/common';

@Injectable()
export class FraudService {

  async checkDeviceFraud(data: any) {

    const issues: string[] = [];

    // Suspiciously low price
    if (data.price && data.price < 5000) {
      issues.push("Suspicious price detected");
    }

    // Extremely old device
    if (data.usageMonths && data.usageMonths > 60) {
      issues.push("Device too old");
    }

    // IMEI validation
    if (!data.imei || data.imei.length !== 15) {
      issues.push("Invalid IMEI number");
    }

    // Non numeric IMEI
    if (data.imei && !/^[0-9]+$/.test(data.imei)) {
      issues.push("IMEI must contain only numbers");
    }

    if (issues.length > 0) {
      return {
        fraudDetected: true,
        issues
      };
    }

    return {
      fraudDetected: false
    };

  }

}