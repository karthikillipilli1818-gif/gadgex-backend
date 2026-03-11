import { Controller, Post, Body } from '@nestjs/common';
import { DemandService } from './demand.service';

@Controller('demand')
export class DemandController {

  constructor(private demandService: DemandService) {}

  @Post('predict')
  predictDemand(@Body() body: any) {

    return this.demandService.predictDemand(body);

  }

}