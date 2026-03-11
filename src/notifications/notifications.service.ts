import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Notification } from './notification.entity';

@Injectable()
export class NotificationsService {

  constructor(
    @InjectRepository(Notification)
    private notificationRepo: Repository<Notification>,
  ) {}

  async createNotification(userId: number, message: string) {

    const notification = this.notificationRepo.create({
      userId,
      message,
      read: false
    });

    return this.notificationRepo.save(notification);
  }

  async getUserNotifications(userId: number) {

    return this.notificationRepo.find({
      where: { userId },
      order: { id: "DESC" }
    });

  }

}