import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { DeviceHistoryService } from './device-history.service';

@Controller('device-history')
export class DeviceHistoryController {

  constructor(private historyService: DeviceHistoryService) {}

  @Post()
  addHistory(@Body() body: any) {
    return this.historyService.addHistory(body);
  }

  @Get(':imei')
  getHistory(@Param('imei') imei: string) {
    return this.historyService.getHistory(imei);
  }

}