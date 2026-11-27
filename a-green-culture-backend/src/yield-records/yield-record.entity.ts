import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToOne, JoinColumn, UpdateDateColumn } from 'typeorm';
import { Farm } from '../farms/farm.entity';
import { Product } from '../products/product.entity';

@Entity('yield_records')
export class YieldRecord {
  @PrimaryGeneratedColumn()
  yieldId: number;
  @Column({type: 'int'})
  farmId: number;
  @Column({type: 'int'})
  productId: number;
  @Column({type: 'date'})
  harvestDate: string;
  @Column({type: 'int'})
  yieldQuantity: number;
  @Column({type: 'varchar', length: 20})
  yieldStatus: string;
  @ManyToOne(() => Farm, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'farmId'})
  farm: Farm;
  @ManyToOne(() => Product, {nullable: false, onDelete: 'RESTRICT'})
  @JoinColumn({name: 'productId'})
  product: Product;
}
