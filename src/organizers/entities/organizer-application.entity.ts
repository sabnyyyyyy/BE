import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

export enum OrganizerStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

@Entity('organizer_applications')
export class OrganizerApplication {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  userId!: string;

  @Column()
  fullName!: string;

  @Column()
  organizationType!: string;

  @Column()
  organizationName!: string;

  @Column()
  legalName!: string;

  @Column()
  phone!: string;

  @Column({
    nullable: true,
  })
  website!: string;

  @Column()
  nik!: string;

  @Column()
  ktpImageUrl!: string;

  @Column()
  selfieImageUrl!: string;

  @Column()
  nib!: string;

  @Column()
  npwp!: string;

  @Column()
  officeAddress!: string;

  @Column()
  legalDocumentUrl!: string;

  @Column({
    type: 'enum',
    enum: OrganizerStatus,
    default: OrganizerStatus.PENDING,
  })
  status!: OrganizerStatus;

  @Column({
    default: 0,
  })
  trustScore!: number;

  @CreateDateColumn()
  createdAt!: Date;
}