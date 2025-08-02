import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Appointment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  residentId: string;

  @Column()
  caregiverId: string;

  @Column()
  appointmentTime: Date;

  @Column({ default: 'pending' })
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}
