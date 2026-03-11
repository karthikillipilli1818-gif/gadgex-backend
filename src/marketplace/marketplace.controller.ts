import { Controller, Get } from '@nestjs/common';
import { MarketplaceService } from './marketplace.service';

@Controller('marketplace')
export class MarketplaceController {

  constructor(private marketplaceService: MarketplaceService) {}

  @Get()
  getMarketplace() {
    return this.marketplaceService.getMarketplace();
  }

}