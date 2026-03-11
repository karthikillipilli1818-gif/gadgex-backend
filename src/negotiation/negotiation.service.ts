import { Injectable } from '@nestjs/common';

@Injectable()
export class NegotiationService {

  calculateFairPrice(data: any) {

    const sellerPrice = data.sellerPrice;
    const buyerOffer = data.buyerOffer;

    const fairPrice = Math.round((sellerPrice + buyerOffer) / 2);

    return {
      sellerPrice,
      buyerOffer,
      suggestedDealPrice: fairPrice
    };

  }

}