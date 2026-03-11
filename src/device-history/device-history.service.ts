import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { DeviceHistory } from './device-history.entity';

@Injectable()
export class DeviceHistoryService {

  constructor(
    @InjectRepository(DeviceHistory)
    private historyRepo: Repository<DeviceHistory>,
  ) {}

  async addHistory(data: any) {

    const history = this.historyRepo.create(data);
    return this.historyRepo.save(history);

  }

  async getHistory(imei: string) {

    return this.historyRepo.find({
      where: { imei }
    });

  }

}