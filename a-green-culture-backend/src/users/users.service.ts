import { Injectable, BadRequestException, ForbiddenException, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Actor } from '../common/security';
import { find, own, farmAccess, productAccess, orderAccess, today, cents, money, nonEmpty, remove } from '../common/helpers';
import { User } from './user.entity';
import { CreateUserDto, RegisterDto, DemoPaymentPreferencesDto } from './dto';
import { DemoPaymentPreference } from './demo-payment-preference.entity';
import * as bcrypt from 'bcryptjs';
@Injectable()
export class UsersService {
  constructor(private readonly db: DataSource) {}
  async create(dto: CreateUserDto | RegisterDto, role: 'consumer' | 'farmer') {
    const repo = this.db.getRepository(User);
    if (await repo.findOneBy({email:dto.email})) throw new ConflictException('Email already registered');
    const user = await repo.save(repo.create({...dto,userRole:role,password:await bcrypt.hash(dto.password,10)}));
    const {password,...safe} = user; return safe;
  }
  async get(actor: Actor, userId: number) { own(actor,userId); return find(this.db.manager,User,{userId},'User'); }
  async demoPreferences(actor: Actor) {
    const row=await this.db.getRepository(DemoPaymentPreference).findOneBy({userId:actor.sub});
    return {bankProvider:row?.bankProvider??null,walletProvider:row?.walletProvider??null};
  }
  async saveDemoPreferences(actor: Actor,dto: DemoPaymentPreferencesDto) {
    const repo=this.db.getRepository(DemoPaymentPreference);
    if(dto.bankProvider===null && dto.walletProvider===null) await repo.delete({userId:actor.sub});
    else await repo.upsert({userId:actor.sub,bankProvider:dto.bankProvider,walletProvider:dto.walletProvider},['userId']);
    return this.demoPreferences(actor);
  }
  list() { return this.db.getRepository(User).find({order:{userId:'ASC'}}); }
}
