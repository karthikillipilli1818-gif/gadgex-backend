import { Controller, Post, Body, Get } from '@nestjs/common';
import { DisputesService } from './disputes.service';

@Controller('disputes')
export class DisputesController {

  constructor(private disputesService: DisputesService) {}

  @Post()
  createDispute(@Body() body: any) {
    return this.disputesService.createDispute(body);
  }

  @Get()
  getDisputes() {
    return this.disputesService.getDisputes();
  }

}