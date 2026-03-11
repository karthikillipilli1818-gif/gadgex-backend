import { Controller, Get, Post, Body } from '@nestjs/common';
import { TransactionsService } from './transactions.service';

@Controller('transactions')
export class TransactionsController {

  constructor(private transactionsService: TransactionsService) {}

  @Post()
  createTransaction(@Body() body: any) {
    return this.transactionsService.createTransaction(body);
  }

  @Get()
  getTransactions() {
    return this.transactionsService.getTransactions();
  }

  @Post('update')
  updateTransaction(@Body() body: any) {
    return this.transactionsService.updateTransactionStatus(
      body.id,
      body.status
    );
  }

}