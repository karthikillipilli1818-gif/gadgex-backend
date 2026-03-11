import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ChatMessage } from './message.entity';

@Injectable()
export class ChatService {

  constructor(
    @InjectRepository(ChatMessage)
    private chatRepo: Repository<ChatMessage>,
  ) {}

  async sendMessage(data: any) {

    const message = this.chatRepo.create({
      ...data,
      createdAt: new Date()
    });

    return this.chatRepo.save(message);

  }

  async getMessages(listingId: number) {

    return this.chatRepo.find({
      where: { listingId },
      order: { createdAt: "ASC" }
    });

  }

}