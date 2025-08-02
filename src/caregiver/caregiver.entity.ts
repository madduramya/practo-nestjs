import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Caregiver {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  specialization: string;

  @Column()
  city: string;

  @Column({ default: true })
  isAvailable: boolean;
}
