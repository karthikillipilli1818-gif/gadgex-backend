import { Controller, Post, Body } from '@nestjs/common';
import { PricePredictorService } from './price-predictor.service';

@Controller('price-predictor')
export class PricePredictorController {

  constructor(private priceService: PricePredictorService) {}

  @Post()
  predictPrice(@Body() body: any) {
    return this.priceService.predictPrice(body);
  }

}