import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { Order } from '../orders/order.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn()
  paymentId: number;
  @Column({type: 'int', unique: true})
  orderId: number;
  @Column({type: 'varchar', length: 50})
  paymentMethod: string;
  @Column({type: 'varchar', length: 20})
  paymentStatus: string;
  @Column({type: 'date', nullable: true})
  paymentDate: string | null;
  @Column({type: 'decimal', precision: 10, scale: 2})
  amount: string;
  @OneToOne(() => Order, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'orderId'})
  order: Order;
}
