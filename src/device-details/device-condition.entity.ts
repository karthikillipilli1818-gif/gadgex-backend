import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class DeviceCondition {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  listingId: number;

  @Column()
  screenCondition: string;

  @Column()
  bodyCondition: string;

  @Column()
  batteryHealth: string;

  @Column()
  accessories: string;

}