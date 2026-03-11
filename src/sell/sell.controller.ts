import { Controller, Post, Body } from '@nestjs/common';
import { SellService } from './sell.service';

@Controller('sell')
export class SellController {

  constructor(private sellService: SellService) {}

  @Post()
  createListing(@Body() body: any) {
    return this.sellService.createSellListing(body);
  }

}