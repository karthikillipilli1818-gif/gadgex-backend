import { Module } from '@nestjs/common';
import { FraudService } from './fraud.service';

@Module({
  providers: [FraudService],
  exports: [FraudService]   // IMPORTANT
})
export class FraudModule {}