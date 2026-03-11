import { Injectable } from '@nestjs/common';
import Razorpay from 'razorpay';
import * as crypto from 'crypto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Listing } from '../listings/listing.entity';

@Injectable()
export class PaymentService {

  private razorpay: Razorpay;

  constructor(
  @InjectRepository(Listing)
  private listingRepository: Repository<Listing>,
) {

  this.razorpay = new Razorpay({
    key_id: "YOUR_KEY_ID",
    key_secret: "YOUR_KEY_SECRET"
  });

}

  async createOrder(amount: number) {

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "order_" + Date.now()
    };

    return this.razorpay.orders.create(options);

  }

 async verifyPayment(data: any) {

  const secret = "YOUR_KEY_SECRET";

  const generatedSignature = crypto
    .createHmac('sha256', secret)
    .update(data.razorpay_order_id + "|" + data.razorpay_payment_id)
    .digest('hex');

  if (generatedSignature === data.razorpay_signature) {

    const listing = await this.listingRepository.findOne({
      where: { id: data.listingId }
    });

    if (listing) {
      listing.paymentCompleted = true;
      listing.status = "pending_admin_review";
      await this.listingRepository.save(listing);
    }

    return { status: "Payment verified and listing activated" };

  }

  return { status: "Payment verification failed" };

}

}