// src/care-notes/entities/care-note.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class CareNote {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  caregiverId: string;

  @Column()
  residentId: string;

  @Column('text')
  note: string;

  @Column()
  createdAt: Date;
}
