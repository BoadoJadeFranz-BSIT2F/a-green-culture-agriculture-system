import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { Product } from '../products/product.entity';

@Entity('inventories')
export class Inventory {
  @PrimaryGeneratedColumn()
  inventoryId: number;
  @Column({type: 'int', unique: true})
  productId: number;
  @Column({type: 'int', default: 0})
  stockQuantity: number;
  @UpdateDateColumn({type: 'datetime'})
  lastUpdated: Date;
  @OneToOne(() => Product, {nullable: false, onDelete: 'CASCADE'})
  @JoinColumn({name: 'productId'})
  product: Product;
}
