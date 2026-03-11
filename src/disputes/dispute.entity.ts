import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Dispute {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  orderId: number;

  @Column()
  buyerId: number;

  @Column()
  sellerId: number;

  @Column()
  reason: string;

  @Column({ default: "open" })
  status: string;

}