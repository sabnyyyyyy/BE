import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('wallets')
export class Wallet {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column({ unique: true })
  publicKey!: string;

  @Column('text')
  encryptedPrivateKey!: string;

  @CreateDateColumn()
  createdAt!: Date;
}