import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class UserKyc {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  aadhaarNumber: string;

  @Column()
  aadhaarImage: string;

}