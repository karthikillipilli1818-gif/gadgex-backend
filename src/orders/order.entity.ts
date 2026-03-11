import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Order {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  buyerId: number;

  @Column()
  listingId: number;

  @Column()
  price: number;

  @Column()
  status: string;

}