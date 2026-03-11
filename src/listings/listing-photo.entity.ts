import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ListingPhoto {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listingId: number;

  @Column()
  imageUrl: string;

}