import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ImeiController } from './imei.controller';
import { ImeiService } from './imei.service';

import { ImeiBlacklist } from './imei-blacklist.entity';
import { Listing } from '../listings/listing.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ImeiBlacklist, Listing])],
  controllers: [ImeiController],
  providers: [ImeiService],
})
export class ImeiModule {}