import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class DevicePassport {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  imei: string;

  @Column()
  brand: string;

  @Column()
  device: string;

  @Column({ default: 1 })
  ownersCount: number;

  @Column({ default: 0 })
  repairCount: number;

  @Column({ default: 0 })
  fraudReports: number;

  @Column({ default: true })
  authenticityVerified: boolean;

  @Column({ default: 80 })
  conditionScore: number;

}