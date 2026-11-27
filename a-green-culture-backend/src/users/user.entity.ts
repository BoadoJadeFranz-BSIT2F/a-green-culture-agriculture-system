import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { Role } from '../common/security';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  userId: number;
  @Column({type: 'varchar', length: 50})
  firstName: string;
  @Column({type: 'varchar', length: 50})
  lastName: string;
  @Column({type: 'varchar', length: 100, unique: true})
  email: string;
  @Column({type: 'varchar', length: 255, select: false})
  password: string;
  @Column({type: 'varchar', length: 15})
  contactNumber: string;
  @Column({type: 'varchar', length: 20, default: 'consumer'})
  userRole: Role;
}
