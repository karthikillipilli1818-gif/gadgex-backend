import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ImeiBlacklist {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  imei: string;

  @Column()
  reason: string;

}