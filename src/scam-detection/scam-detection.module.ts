import { Module } from '@nestjs/common';
import { ScamDetectionService } from './scam-detection.service';

@Module({
  providers: [ScamDetectionService],
  exports: [ScamDetectionService],
})
export class ScamDetectionModule {}