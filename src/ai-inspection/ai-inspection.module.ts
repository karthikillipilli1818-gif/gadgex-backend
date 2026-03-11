import { Module } from '@nestjs/common';
import { AiInspectionService } from './ai-inspection.service';
import { AiInspectionController } from './ai-inspection.controller';

@Module({
  providers: [AiInspectionService],
  controllers: [AiInspectionController],
})
export class AiInspectionModule {}