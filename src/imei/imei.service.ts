import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ImeiBlacklist } from './imei-blacklist.entity';
import { Listing } from '../listings/listing.entity';

@Injectable()
export class ImeiService {

  constructor(
    @InjectRepository(ImeiBlacklist)
    private blacklistRepository: Repository<ImeiBlacklist>,

    @InjectRepository(Listing)
    private listingRepository: Repository<Listing>,
  ) {}

  async checkImei(imei: string) {

    const blacklisted = await this.blacklistRepository.findOne({
      where: { imei }
    });

    if (blacklisted) {
      return {
        status: "blocked",
        reason: blacklisted.reason
      };
    }

    const existing = await this.listingRepository.findOne({
      where: { imei }
    });

    if (existing) {
      return {
        status: "duplicate",
        message: "IMEI already listed"
      };
    }

    return {
      status: "safe",
      message: "IMEI is valid"
    };

  }

}