import { Controller, Post, Body } from '@nestjs/common';
import { AntifraudService } from './antifraud.service';

@Controller('antifraud')
export class AntifraudController {

  constructor(private antifraudService: AntifraudService) {}

  @Post('analyze')
  analyze(@Body() body: any) {
    return this.antifraudService.analyzeUserBehavior(body);
  }

}