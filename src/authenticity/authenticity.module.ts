import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DeviceAuth } from './device-auth.entity';
import { AuthenticityService } from './authenticity.service';

@Module({
  imports: [TypeOrmModule.forFeature([DeviceAuth])],
  providers: [AuthenticityService],
  exports: [AuthenticityService]
})
export class AuthenticityModule {}