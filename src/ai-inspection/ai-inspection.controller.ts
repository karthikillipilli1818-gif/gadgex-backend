import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { AiInspectionService } from './ai-inspection.service';

@Controller('ai-inspection')
export class AiInspectionController {

  constructor(private aiService: AiInspectionService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  inspectImage(@UploadedFile() file: any) {

    if (!file) {
      return { message: "No file uploaded" };
    }

    return this.aiService.analyzeImage(file.originalname);

  }

}