import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Offer {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listingId: number;

  @Column()
  buyerId: number;

  @Column()
  sellerId: number;

  @Column()
  offerPrice: number;

  @Column({ default: "pending" })
  status: string;

}