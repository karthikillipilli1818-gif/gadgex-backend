import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { DeviceInspection } from './device-inspection.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeviceInspection])],
  providers: [AiService],
  controllers: [AiController],
})
export class AiModule {}