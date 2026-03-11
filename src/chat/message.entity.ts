import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ChatMessage {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listingId: number;

  @Column()
  senderId: number;

  @Column()
  receiverId: number;

  @Column()
  message: string;

  @Column()
  createdAt: Date;

}