import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class User {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  phone: string;

  @Column({ default: false })
  aadhaarVerified: boolean;

  @Column({ default: 0 })
  trustScore: number;

  @Column({ default: 0 })
  successfulListings: number;

  @Column({ default: 0 })
  rejectedListings: number;

  @Column({ default: 0 })
  totalRatings: number;

  @Column({ default: 0 })
  ratingSum: number;

  @Column({ default: false })
  isBlocked: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @Column()
    password: string;

    @Column({ default: 'user' })
    role: string;

}