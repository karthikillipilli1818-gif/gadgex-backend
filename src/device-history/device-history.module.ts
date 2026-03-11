import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DeviceHistory } from './device-history.entity';
import { DeviceHistoryService } from './device-history.service';
import { DeviceHistoryController } from './device-history.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([DeviceHistory])
  ],
  providers: [DeviceHistoryService],
  controllers: [DeviceHistoryController],
})
export class DeviceHistoryModule {}