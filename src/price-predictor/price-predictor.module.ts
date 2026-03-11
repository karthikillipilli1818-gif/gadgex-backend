import { Module } from '@nestjs/common';
import { PricePredictorService } from './price-predictor.service';
import { PricePredictorController } from './price-predictor.controller';

@Module({
  providers: [PricePredictorService],
  controllers: [PricePredictorController],
  exports: [PricePredictorService]   // IMPORTANT
})
export class PricePredictorModule {}