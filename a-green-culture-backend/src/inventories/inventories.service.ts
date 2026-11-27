import { Injectable, BadRequestException, ForbiddenException, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Actor } from '../common/security';
import { find, own, farmAccess, productAccess, orderAccess, today, cents, money, nonEmpty, remove } from '../common/helpers';
import { Inventory } from './inventory.entity';
import { UpdateInventoryDto } from './dto';
@Injectable()
export class InventoriesService {
  constructor(private readonly db: DataSource) {}
  async get(actor: Actor,id: number) { const inv=await find(this.db.manager,Inventory,{inventoryId:id},'Inventory'); await productAccess(this.db.manager,actor,inv.productId); return inv; }
  async list(actor: Actor) { const qb=this.db.getRepository(Inventory).createQueryBuilder('i').innerJoin('i.product','p').innerJoin('p.farm','f'); if(actor.role!=='admin') qb.where('f.userId = :id',{id:actor.sub}); return qb.orderBy('i.inventoryId','ASC').getMany(); }
  update(actor: Actor,id: number,dto: UpdateInventoryDto) { return this.db.transaction(async em => { const inv=await em.getRepository(Inventory).findOne({where:{inventoryId:id},lock:{mode:'pessimistic_write'}}); if(!inv) throw new NotFoundException('Inventory not found'); await productAccess(em,actor,inv.productId); inv.stockQuantity=dto.stockQuantity; return em.getRepository(Inventory).save(inv); }); }
}
