import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Transaction } from './transaction.entity';

@Injectable()
export class TransactionsService {

  constructor(
    @InjectRepository(Transaction)
    private transactionRepo: Repository<Transaction>,
  ) {}

  async createTransaction(data: any) {

    const transaction = this.transactionRepo.create(data);

    return this.transactionRepo.save(transaction);
  }

  async getTransactions() {

    return this.transactionRepo.find();
  }

  async updateTransactionStatus(id: number, status: string) {

    const transaction = await this.transactionRepo.findOne({
      where: { id }
    });

    if (!transaction) {
      return { message: "Transaction not found" };
    }

    transaction.status = status;

    return this.transactionRepo.save(transaction);
  }

}