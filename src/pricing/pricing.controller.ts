import { Controller, Post, Body } from '@nestjs/common';
import { PricingService } from './pricing.service';

@Controller('pricing')
export class PricingController {

  constructor(private pricingService: PricingService) {}

  @Post('estimate')
  estimatePrice(@Body() body: any) {
    return this.pricingService.calculatePrice(body);
  }

}