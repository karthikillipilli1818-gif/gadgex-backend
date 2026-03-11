import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './user.entity';
import { UserKyc } from './user-kyc.entity';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

    @InjectRepository(UserKyc)
    private kycRepository: Repository<UserKyc>,
  ) {}

  // Create User
  async createUser(data: any) {

    const user = this.userRepository.create({
      name: data.name,
      phone: data.phone
    });

    return this.userRepository.save(user);
  }

  // Get All Users
  async getUsers() {
    return this.userRepository.find();
  }

  // Get Single User
  async getUser(id: number) {

    const user = await this.userRepository.findOne({
      where: { id }
    });

    return user;
  }

  // Submit Aadhaar KYC
  async submitKyc(data: any) {

    const kyc = this.kycRepository.create({
      userId: data.userId,
      aadhaarNumber: data.aadhaarNumber,
      aadhaarImage: data.aadhaarImage
    });

    await this.kycRepository.save(kyc);

    const user = await this.userRepository.findOne({
      where: { id: data.userId }
    });

    if (user) {
      user.aadhaarVerified = true;
      await this.userRepository.save(user);
    }

    return {
      message: "KYC submitted successfully"
    };

  }

  // Calculate Reputation
  async getUserReputation(userId: number) {

    const user = await this.userRepository.findOne({
      where: { id: userId }
    });

    if (!user) {
      return { message: "User not found" };
    }

    let score = 50;

    if (user.aadhaarVerified) {
      score += 20;
    }

    score += user.successfulListings * 2;
    score -= user.rejectedListings * 2;

    if (user.totalRatings > 0) {
      const avg = user.ratingSum / user.totalRatings;
      score += avg * 3;
    }

    if (score > 100) score = 100;
    if (score < 0) score = 0;

    let level = "Risky Seller";

    if (score >= 90) level = "Elite Seller";
    else if (score >= 70) level = "Trusted Seller";
    else if (score >= 50) level = "Normal Seller";

    return {
      userId,
      trustScore: score,
      level
    };

  }

}