import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeviceDetailsController } from './device-details.controller';
import { DeviceDetailsService } from './device-details.service';
import { DeviceCondition } from './device-condition.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeviceCondition])],
  controllers: [DeviceDetailsController],
  providers: [DeviceDetailsService],
})
export class DeviceDetailsModule {}