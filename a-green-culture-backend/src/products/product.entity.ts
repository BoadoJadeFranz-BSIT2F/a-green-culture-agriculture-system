import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { Farm } from '../farms/farm.entity';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  productId: number;
  @Column({type: 'int'})
  farmId: number;
  @Column({type: 'varchar', length: 100})
  productName: string;
  @Column({type: 'varchar', length: 50})
  category: string;
  @Column({type: 'decimal', precision: 10, scale: 2})
  price: string;
  @Column({type: 'text', nullable: true})
  description: string | null;
  @ManyToOne(() => Farm, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'farmId'})
  farm: Farm;
}
