import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Device {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  brandId: number;

  @Column()
  seriesId: number;

  @Column()
  name: string;

  @Column()
  mrp: number;

}