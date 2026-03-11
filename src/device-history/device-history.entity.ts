import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class DeviceHistory {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  imei: string;

  @Column()
  ownerId: number;

  @Column()
  ownerName: string;

  @Column()
  purchaseYear: number;

  @Column({ nullable: true })
  repairHistory: string;

}