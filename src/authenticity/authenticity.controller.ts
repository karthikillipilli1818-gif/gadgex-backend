import { Controller, Post, Body } from '@nestjs/common';
import { AuthenticityService } from './authenticity.service';

@Controller('authenticity')
export class AuthenticityController {

  constructor(private authenticityService: AuthenticityService) {}

  @Post('verify')
  verifyDevice(@Body() body: any) {
    return this.authenticityService.verifyDevice(body);
  }

}