import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('otps')
export class Otp {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column()
  email!: string;
  
  @Column()
  code!: string;

  @Column({ default: 0 })
  attempts!: number;

  @Column()
  expiresAt!: Date;

  @CreateDateColumn()
  createdAt!: Date;
}