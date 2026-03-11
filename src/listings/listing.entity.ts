import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Listing {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  brand: string;

  @Column()
  series: string;

  @Column()
  model: string;

  @Column()
  storage: string;

  @Column()
  device: string;

  @Column()
  condition: string;   // ⭐ ADD THIS

  @Column()
  price: number;

  @Column({ nullable: true })
  imei: string;

  @Column({ default: false })
  paymentCompleted: boolean;

  @Column({ default: "pending_admin_review" })
  status: string;

  // Ranking fields

  @Column({ default: 50 })
  sellerTrust: number;

  @Column({ default: 80 })
  conditionScore: number;

  @Column({ default: 70 })
  priceFairness: number;

  @Column({ default: 50 })
  demand: number;

}