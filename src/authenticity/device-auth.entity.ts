import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class DeviceAuth {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  imei: string;

  @Column()
  device: string;

  @Column({ default: false })
  duplicate: boolean;

}