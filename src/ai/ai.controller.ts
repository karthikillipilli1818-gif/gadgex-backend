import { Controller, Post, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {

  constructor(private aiService: AiService) {}

  @Post('analyze')
  analyze(@Body() body: any) {

    return this.aiService.analyzeDevicePhoto(body);

  }

}