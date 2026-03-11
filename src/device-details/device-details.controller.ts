import { Controller, Get, Param } from '@nestjs/common';
import { DeviceDetailsService } from './device-details.service';

@Controller('devices')
export class DeviceDetailsController {

  constructor(private readonly deviceDetailsService: DeviceDetailsService) {}

  @Get(':id/options')
  getDeviceOptions(@Param('id') id: string) {
    return this.deviceDetailsService.getDeviceOptions(Number(id));
  }

}