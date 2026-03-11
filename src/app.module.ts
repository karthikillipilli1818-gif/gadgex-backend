import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { BrandsModule } from './brands/brands.module';
import { SeriesModule } from './series/series.module';
import { DevicesModule } from './devices/devices.module';
import { ListingsModule } from './listings/listings.module';
import { UsersModule } from './users/users.module';
import { DeviceDetailsModule } from './device-details/device-details.module';
import { PricingModule } from './pricing/pricing.module';
import { ImeiModule } from './imei/imei.module';
import { UploadModule } from './upload/upload.module';
import { MarketplaceModule } from './marketplace/marketplace.module';
import { SellModule } from './sell/sell.module';
import { AdminModule } from './admin/admin.module';
import { SearchModule } from './search/search.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { OrdersModule } from './orders/orders.module';
import { PaymentModule } from './payment/payment.module';
import { FraudModule } from './fraud/fraud.module';
import { NotificationsModule } from './notifications/notifications.module';
import { ChatModule } from './chat/chat.module';
import { AiModule } from './ai/ai.module';
import { ReviewsModule } from './reviews/reviews.module';
import { TransactionsModule } from './transactions/transactions.module';
import { AuthenticityModule } from './authenticity/authenticity.module';
import { DeviceHistoryModule } from './device-history/device-history.module';
import { PricePredictorModule } from './price-predictor/price-predictor.module';
import { RankingService } from './ranking/ranking.service';
import { RankingModule } from './ranking/ranking.module';
import { OffersModule } from './offers/offers.module';
import { DevicePassportModule } from './device-passport/device-passport.module';
import { ScamDetectionModule } from './scam-detection/scam-detection.module';
import { ReputationModule } from './reputation/reputation.module';
import { NegotiationModule } from './negotiation/negotiation.module';
import { DisputesModule } from './disputes/disputes.module';
import { DemandModule } from './demand/demand.module';
import { AntifraudModule } from './antifraud/antifraud.module';
import { RecommendationModule } from './recommendation/recommendation.module';
import { AuthModule } from './auth/auth.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { AiInspectionModule } from './ai-inspection/ai-inspection.module';

@Module({
  imports: [

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Karthik@4699',   // change if your password is different
      database: 'gadgex',
      autoLoadEntities: true,
      synchronize: true,
    }),

    BrandsModule,
    SeriesModule,
    DevicesModule,
    ListingsModule,
    UsersModule,
    DeviceDetailsModule,
    PricingModule,
    ImeiModule,
    UploadModule,
    MarketplaceModule,
    SellModule,
    AdminModule,
    SearchModule,
    DashboardModule,
    OrdersModule,
    PaymentModule,
    FraudModule,
    NotificationsModule,
    ChatModule,
    AiModule,
    ReviewsModule,
    TransactionsModule,
    AuthenticityModule,
    DeviceHistoryModule,
    PricePredictorModule,
    RankingModule,
    OffersModule,
    DevicePassportModule,
    ScamDetectionModule,
    ReputationModule,
    NegotiationModule,
    DisputesModule,
    DemandModule,
    AntifraudModule,
    RecommendationModule,
    AuthModule,
    AnalyticsModule,
    AiInspectionModule,
  ],

  controllers: [AppController],
  providers: [AppService, RankingService],
})

export class AppModule {}