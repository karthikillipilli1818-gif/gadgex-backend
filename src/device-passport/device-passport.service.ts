import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DevicePassport } from './device-passport.entity';

@Injectable()
export class DevicePassportService {

  constructor(
    @InjectRepository(DevicePassport)
    private passportRepo: Repository<DevicePassport>,
  ) {}

  async getPassport(imei: string) {

    return this.passportRepo.findOne({
      where: { imei }
    });

  }

  async createPassport(data: any) {

    const passport = this.passportRepo.create(data);
    return this.passportRepo.save(passport);

  }

}