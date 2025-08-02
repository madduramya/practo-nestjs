import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Residents {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column()
  address: string;
}
