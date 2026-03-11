import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Transaction {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listingId: number;

  @Column()
  buyerId: number;

  @Column()
  sellerId: number;

  @Column()
  amount: number;

  @Column({ default: "initiated" })
  status: string;

  @Column({ default: false })
  paymentCompleted: boolean;

}