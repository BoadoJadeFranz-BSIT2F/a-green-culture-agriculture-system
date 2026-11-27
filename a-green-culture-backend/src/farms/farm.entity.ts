import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('farms')
export class Farm {
  @PrimaryGeneratedColumn()
  farmId: number;
  @Column({type: 'int'})
  userId: number;
  @Column({type: 'varchar', length: 100})
  farmName: string;
  @Column({type: 'varchar', length: 255})
  farmLocation: string;
  @Column({type: 'text', nullable: true})
  farmDescription: string | null;
  @ManyToOne(() => User, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'userId'})
  owner: User;
}
