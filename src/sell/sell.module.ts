import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SellController } from './sell.controller';
import { SellService } from './sell.service';
import { Listing } from '../listings/listing.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Listing])
  ],
  controllers: [SellController],
  providers: [SellService],
})
export class SellModule {}