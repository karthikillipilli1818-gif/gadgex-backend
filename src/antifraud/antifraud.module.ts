import { Module } from '@nestjs/common';
import { AntifraudService } from './antifraud.service';
import { AntifraudController } from './antifraud.controller';

@Module({
  providers: [AntifraudService],
  controllers: [AntifraudController],
})
export class AntifraudModule {}