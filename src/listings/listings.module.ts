import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Listing } from './listing.entity';
import { ListingPhoto } from './listing-photo.entity';
import { UserKyc } from '../users/user-kyc.entity';

import { ListingsService } from './listings.service';
import { ListingsController } from './listings.controller';

import { FraudModule } from '../fraud/fraud.module';
import { AuthenticityModule } from '../authenticity/authenticity.module';
import { PricePredictorModule } from '../price-predictor/price-predictor.module';
import { ScamDetectionModule } from '../scam-detection/scam-detection.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Listing, ListingPhoto, UserKyc]),
    FraudModule,
    PricePredictorModule,
    ScamDetectionModule
  ],
  controllers: [ListingsController],
  providers: [ListingsService],
})
export class ListingsModule {}