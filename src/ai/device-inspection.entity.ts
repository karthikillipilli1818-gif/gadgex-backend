import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class DeviceInspection {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listingId: number;

  @Column()
  imageUrl: string;

  @Column()
  conditionScore: number;

  @Column()
  issues: string;

}