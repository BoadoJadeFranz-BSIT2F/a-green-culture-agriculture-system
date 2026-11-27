import { Injectable, BadRequestException, ForbiddenException, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Actor } from '../common/security';
import { find, own, farmAccess, productAccess, orderAccess, today, cents, money, nonEmpty, remove } from '../common/helpers';
import { Farm } from './farm.entity';
import { CreateFarmDto, ReplaceFarmDto } from './dto';
@Injectable()
export class FarmsService {
  constructor(private readonly db: DataSource) {}
  list() { return this.db.getRepository(Farm).find({order:{farmId:'ASC'}}); }
  get(id: number) { return find(this.db.manager,Farm,{farmId:id},'Farm'); }
  create(actor: Actor, dto: CreateFarmDto) { const repo = this.db.getRepository(Farm); return repo.save(repo.create({...dto,userId:actor.sub})); }
  async replace(actor: Actor,id: number,dto: ReplaceFarmDto) { const farm = await farmAccess(this.db.manager,actor,id); return this.db.getRepository(Farm).save({...farm,...dto,farmDescription:dto.farmDescription ?? null}); }
  async delete(actor: Actor,id: number) { const farm = await farmAccess(this.db.manager,actor,id); await remove(this.db.manager,Farm,farm); }
}
