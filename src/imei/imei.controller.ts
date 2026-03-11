import { Controller, Post, Body } from '@nestjs/common';
import { ImeiService } from './imei.service';

@Controller('imei')
export class ImeiController {

  constructor(private imeiService: ImeiService) {}

  @Post('check')
  checkImei(@Body() body: any) {
    return this.imeiService.checkImei(body.imei);
  }

}