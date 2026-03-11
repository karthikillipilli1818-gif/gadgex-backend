import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { OffersService } from './offers.service';

@Controller('offers')
export class OffersController {

  constructor(private offersService: OffersService) {}

  @Post()
  createOffer(@Body() body: any) {
    return this.offersService.createOffer(body);
  }

  @Get(':listingId')
  getOffers(@Param('listingId') listingId: number) {
    return this.offersService.getListingOffers(Number(listingId));
  }

}