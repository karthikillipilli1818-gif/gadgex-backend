import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Series {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  brandId: number;

  @Column()
  name: string;

}