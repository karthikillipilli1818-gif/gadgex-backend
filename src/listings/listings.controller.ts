import { Controller, Get, Post, Body } from '@nestjs/common';
import { ListingsService } from './listings.service';

@Controller('listings')
export class ListingsController {

  constructor(private readonly listingsService: ListingsService) {}

  @Post()
  createListing(@Body() body: any) {
    return this.listingsService.createListing(body);
  }

  @Get()
  getListings() {
    return this.listingsService.getListings();
  }

}