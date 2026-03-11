import { Module } from '@nestjs/common';
import { NegotiationService } from './negotiation.service';
import { NegotiationController } from './negotiation.controller';

@Module({
  providers: [NegotiationService],
  controllers: [NegotiationController],
})
export class NegotiationModule {}