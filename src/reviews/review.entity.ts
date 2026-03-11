import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Review {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  sellerId: number;

  @Column()
  buyerId: number;

  @Column()
  rating: number;

  @Column()
  comment: string;

}