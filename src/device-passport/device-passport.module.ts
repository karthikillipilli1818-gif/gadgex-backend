import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DevicePassport } from './device-passport.entity';
import { DevicePassportService } from './device-passport.service';
import { DevicePassportController } from './device-passport.controller';

@Module({
  imports: [TypeOrmModule.forFeature([DevicePassport])],
  providers: [DevicePassportService],
  controllers: [DevicePassportController],
  exports: [DevicePassportService]
})
export class DevicePassportModule {}