import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Device } from './device.entity';
import { DeviceStorage } from './device-storage.entity';

@Injectable()
export class DevicesService {

  constructor(
    @InjectRepository(Device)
    private deviceRepo: Repository<Device>,

    @InjectRepository(DeviceStorage)
    private storageRepo: Repository<DeviceStorage>,
  ) {}

  getDevicesBySeries(seriesId: number) {

    return this.deviceRepo.find({
      where: { seriesId }
    });

  }

  getStorageOptions(deviceId: number) {

    return this.storageRepo.find({
      where: { deviceId }
    });

  }

}