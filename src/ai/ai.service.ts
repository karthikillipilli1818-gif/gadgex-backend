import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DeviceInspection } from './device-inspection.entity';

@Injectable()
export class AiService {

  constructor(
    @InjectRepository(DeviceInspection)
    private inspectionRepo: Repository<DeviceInspection>,
  ) {}

  async analyzeDevicePhoto(data: any) {

    let score = 90;
    let issues: string[] = [];

    if (data.imageUrl.includes("crack")) {
      score -= 40;
      issues.push("Screen crack detected");
    }

    if (data.imageUrl.includes("scratch")) {
      score -= 20;
      issues.push("Scratches detected");
    }

    if (score < 0) score = 0;

    const inspection = this.inspectionRepo.create({
      listingId: data.listingId,
      imageUrl: data.imageUrl,
      conditionScore: score,
      issues: issues.join(", ")
    });

    return this.inspectionRepo.save(inspection);

  }

}