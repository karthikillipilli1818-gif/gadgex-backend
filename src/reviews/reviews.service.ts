import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Review } from './review.entity';

@Injectable()
export class ReviewsService {

  constructor(
    @InjectRepository(Review)
    private reviewRepo: Repository<Review>,
  ) {}

  async addReview(data: any) {

    const review = this.reviewRepo.create(data);
    return this.reviewRepo.save(review);

  }

  async getSellerReviews(sellerId: number) {

    return this.reviewRepo.find({
      where: { sellerId }
    });

  }

}