import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Dispute } from './dispute.entity';

@Injectable()
export class DisputesService {

  constructor(
    @InjectRepository(Dispute)
    private disputeRepo: Repository<Dispute>,
  ) {}

  async createDispute(data: any) {

    const dispute = this.disputeRepo.create(data);
    return this.disputeRepo.save(dispute);

  }

  async getDisputes() {

    return this.disputeRepo.find();

  }

}