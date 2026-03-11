import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DeviceAuth } from './device-auth.entity';

@Injectable()
export class AuthenticityService {

  constructor(
    @InjectRepository(DeviceAuth)
    private authRepo: Repository<DeviceAuth>,
  ) {}

  async verifyDevice(data: any) {

    const existing = await this.authRepo.findOne({
      where: { imei: data.imei }
    });

    if (existing) {
      return {
        message: "Device already exists",
        duplicate: true
      };
    }

    const device = this.authRepo.create({
      imei: data.imei,
      device: data.device,
      duplicate: false
    });

    await this.authRepo.save(device);

    return {
      duplicate: false
    };

  }

}