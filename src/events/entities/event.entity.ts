import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  organizerId!: string;

  @Column()
  title!: string;

  @Column('text')
  description!: string;

  @Column()
  location!: string;

  @Column()
  eventDate!: Date;

  @Column('decimal')
  ticketPrice!: number;

  @Column()
  totalTickets!: number;

  @Column({
    default: true,
  })
  isPublished!: boolean;

  @CreateDateColumn()
  createdAt!: Date;
}