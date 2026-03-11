import { Controller, Get, Param } from '@nestjs/common';
import { DevicesService } from './devices.service';

@Controller()
export class DevicesController {

  constructor(private devicesService: DevicesService) {}

  @Get('series/:id/devices')
  getDevices(@Param('id') id: string) {

    return this.devicesService.getDevicesBySeries(Number(id));

  }

  @Get('devices/:id/storage')
  getStorage(@Param('id') id: string) {

    return this.devicesService.getStorageOptions(Number(id));

  }

}