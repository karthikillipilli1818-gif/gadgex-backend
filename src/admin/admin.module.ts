import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Listing } from '../listings/listing.entity';
import { User } from '../users/user.entity';

import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';

import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Listing, User]),
    NotificationsModule
  ],
  providers: [AdminService],
  controllers: [AdminController],
})
export class AdminModule {}