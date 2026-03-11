import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { DevicePassportService } from './device-passport.service';

@Controller('device-passport')
export class DevicePassportController {

  constructor(private passportService: DevicePassportService) {}

  @Post()
  createPassport(@Body() body: any) {
    return this.passportService.createPassport(body);
  }

  @Get(':imei')
  getPassport(@Param('imei') imei: string) {
    return this.passportService.getPassport(imei);
  }

}