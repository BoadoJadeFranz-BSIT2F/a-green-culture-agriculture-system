import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { Order } from '../orders/order.entity';
import { Product } from '../products/product.entity';

@Entity('order_details')
export class OrderDetail {
  @PrimaryGeneratedColumn()
  orderDetailId: number;
  @Column({type: 'int'})
  orderId: number;
  @Column({type: 'int'})
  productId: number;
  @Column({type: 'int'})
  quantity: number;
  @Column({type: 'decimal', precision: 10, scale: 2})
  subtotal: string;
  @ManyToOne(() => Order, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'orderId'})
  order: Order;
  @ManyToOne(() => Product, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'productId'})
  product: Product;
}
