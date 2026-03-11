import { Controller, Post, Body } from '@nestjs/common';
import { NegotiationService } from './negotiation.service';

@Controller('negotiation')
export class NegotiationController {

  constructor(private negotiationService: NegotiationService) {}

  @Post('suggest')
  suggestPrice(@Body() body: any) {
    return this.negotiationService.calculateFairPrice(body);
  }

}