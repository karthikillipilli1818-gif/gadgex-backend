import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {

  constructor(private chatService: ChatService) {}

  @Post('send')
  sendMessage(@Body() body: any) {

    return this.chatService.sendMessage(body);

  }

  @Get(':listingId')
  getMessages(@Param('listingId') listingId: string) {

    return this.chatService.getMessages(Number(listingId));

  }

}