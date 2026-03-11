import { Controller, Get, Param } from '@nestjs/common';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {

  constructor(private notificationsService: NotificationsService) {}

  @Get(':userId')
  getUserNotifications(@Param('userId') userId: number) {
    return this.notificationsService.getUserNotifications(Number(userId));
  }

}