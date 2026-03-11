import { Injectable } from '@nestjs/common';

@Injectable()
export class DeviceDetailsService {

  getDeviceOptions(deviceId: number) {

    return {
      deviceId,
      storageOptions: ["128GB", "256GB", "512GB"],
      conditions: ["Like New", "Good", "Average", "Damaged"],
      accessories: ["Box", "Charger", "Cable", "No Accessories"]
    };

  }

}