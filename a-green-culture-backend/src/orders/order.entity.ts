import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  orderId: number;
  @Column({type: 'int'})
  userId: number;
  @Column({type: 'date'})
  orderDate: string;
  @Column({type: 'decimal', precision: 10, scale: 2, default: 0})
  totalAmount: string;
  @Column({type: 'varchar', length: 20, default: 'pending'})
  orderStatus: string;
  @ManyToOne(() => User, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'userId'})
  consumer: User;
}
