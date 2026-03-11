import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Escrow {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  orderId: number;

  @Column()
  buyerId: number;

  @Column()
  sellerId: number;

  @Column()
  amount: number;

  @Column()
  status: string;

}