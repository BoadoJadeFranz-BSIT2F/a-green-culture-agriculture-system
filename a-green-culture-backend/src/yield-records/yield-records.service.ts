import { Injectable, BadRequestException, ForbiddenException, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Actor } from '../common/security';
import { find, own, farmAccess, productAccess, orderAccess, today, cents, money, nonEmpty, remove } from '../common/helpers';
import { YieldRecord } from './yield-record.entity';
import { Product } from '../products/product.entity';
import { CreateYieldDto, YieldQueryDto } from './dto';
@Injectable()
export class YieldRecordsService {
  constructor(private readonly db: DataSource) {}
  async create(actor: Actor,dto: CreateYieldDto) { await farmAccess(this.db.manager,actor,dto.farmId); const product=await find(this.db.manager,Product,{productId:dto.productId},'Product'); if(product.farmId!==dto.farmId) throw new BadRequestException('Product does not belong to this farm'); const repo=this.db.getRepository(YieldRecord); return repo.save(repo.create(dto)); }
  async list(actor: Actor,query: YieldQueryDto) { if(query.farmId!==undefined) await farmAccess(this.db.manager,actor,query.farmId); const qb=this.db.getRepository(YieldRecord).createQueryBuilder('y').innerJoin('y.farm','f'); if(actor.role!=='admin') qb.andWhere('f.userId = :userId',{userId:actor.sub}); if(query.farmId!==undefined) qb.andWhere('y.farmId = :farmId',{farmId:query.farmId}); return qb.orderBy('y.yieldId','ASC').getMany(); }
  async delete(actor: Actor,id: number) { const record=await find(this.db.manager,YieldRecord,{yieldId:id},'Yield record'); await farmAccess(this.db.manager,actor,record.farmId); await remove(this.db.manager,YieldRecord,record); }
}
