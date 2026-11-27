import { Injectable, BadRequestException, ForbiddenException, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Actor } from '../common/security';
import { find, own, farmAccess, productAccess, orderAccess, today, cents, money, nonEmpty, remove } from '../common/helpers';
import { Product } from './product.entity';
import { Inventory } from '../inventories/inventory.entity';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto';
@Injectable()
export class ProductsService {
  constructor(private readonly db: DataSource) {}
  list(query: ProductQueryDto) { return this.db.getRepository(Product).find({where:query.category?{category:query.category}:{},order:{productId:'ASC'},skip:((query.page??1)-1)*20,take:20}); }
  get(id: number) { return find(this.db.manager,Product,{productId:id},'Product'); }
  create(actor: Actor,dto: CreateProductDto) { return this.db.transaction(async em => { await farmAccess(em,actor,dto.farmId); const repo=em.getRepository(Product); const product=await repo.save(repo.create({...dto,price:money(cents(dto.price))})); const inv=em.getRepository(Inventory); await inv.save(inv.create({productId:product.productId,stockQuantity:0})); return product; }); }
  async update(actor: Actor,id: number,dto: UpdateProductDto) { nonEmpty(dto); const product=await productAccess(this.db.manager,actor,id); return this.db.getRepository(Product).save({...product,...dto,...(dto.price!==undefined?{price:money(cents(dto.price))}:{})}); }
  async delete(actor: Actor,id: number) { const product=await productAccess(this.db.manager,actor,id); await remove(this.db.manager,Product,product); }
}
