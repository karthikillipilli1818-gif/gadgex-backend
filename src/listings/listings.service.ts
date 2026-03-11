import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Listing } from './listing.entity';
import { ListingPhoto } from './listing-photo.entity';
import { UserKyc } from '../users/user-kyc.entity';

import { FraudService } from '../fraud/fraud.service';
import { PricePredictorService } from '../price-predictor/price-predictor.service';
import { ScamDetectionService } from '../scam-detection/scam-detection.service';

@Injectable()
export class ListingsService {

  constructor(
    @InjectRepository(Listing)
    private listingRepository: Repository<Listing>,

    @InjectRepository(ListingPhoto)
    private photoRepository: Repository<ListingPhoto>,

    @InjectRepository(UserKyc)
    private kycRepository: Repository<UserKyc>,

    private fraudService: FraudService,
    private pricePredictor: PricePredictorService,
    private scamDetectionService: ScamDetectionService
  ) {}

  async getListings() {

    const listings = await this.listingRepository.find();
    const result: any[] = [];

    for (const listing of listings) {

      const photos = await this.photoRepository.find({
        where: { listingId: listing.id }
      });

      result.push({
        ...listing,
        photos
      });

    }

    return result;
  }

  async createListing(data: any) {

    const scamCheck = await this.scamDetectionService.analyzeListing(data);

    if (scamCheck.scamDetected) {
      return {
        message: "Listing flagged as suspicious",
        issues: scamCheck.issues
      };
    }

    const predicted = this.pricePredictor.predictPrice({
      originalPrice: data.originalPrice,
      usageMonths: data.usageMonths,
      condition: data.condition,
      storage: data.storage
    });

    const listing = this.listingRepository.create({
      ...data,
      suggestedPrice: predicted.predictedPrice,
      status: "pending_admin_review"
    });

    return this.listingRepository.save(listing);

  }

}