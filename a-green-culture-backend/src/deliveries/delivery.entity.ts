import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { Order } from '../orders/order.entity';

@Entity('deliveries')
export class Delivery {
  @PrimaryGeneratedColumn()
  deliveryId: number;
  @Column({type: 'int', unique: true})
  orderId: number;
  @Column({type: 'varchar', length: 50, nullable: true, unique: true})
  trackingNumber: string | null;
  @Column({type: 'varchar', length: 255})
  deliveryAddress: string;
  @Column({type: 'varchar', length: 20})
  deliveryStatus: string;
  @Column({type: 'date', nullable: true})
  estimatedDeliveryDate: string | null;
  @OneToOne(() => Order, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'orderId'})
  order: Order;
}
