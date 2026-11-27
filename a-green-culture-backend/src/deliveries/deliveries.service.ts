import { Injectable, BadRequestException, ForbiddenException, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Actor } from '../common/security';
import { find, own, farmAccess, productAccess, orderAccess, today, cents, money, nonEmpty, remove } from '../common/helpers';
import { Delivery } from './delivery.entity';
import { Order } from '../orders/order.entity';
import { Payment } from '../payments/payment.entity';
import { CreateDeliveryDto, UpdateDeliveryDto } from './dto';
@Injectable()
export class DeliveriesService {
  constructor(private readonly db: DataSource) {}
  async create(dto: CreateDeliveryDto) { const order=await find(this.db.manager,Order,{orderId:dto.orderId},'Order'); if(order.orderStatus!=='paid') { const payment=await this.db.getRepository(Payment).findOneBy({orderId:order.orderId}); if(order.orderStatus!=='awaiting_payment'||payment?.paymentMethod!=='Demo cash on delivery'||payment.paymentStatus!=='pending') throw new BadRequestException('Order must be paid or have demo cash on delivery arranged before delivery'); } const repo=this.db.getRepository(Delivery); return repo.save(repo.create(dto)); }
  async get(actor: Actor,id: number) { const delivery=await find(this.db.manager,Delivery,{deliveryId:id},'Delivery'); await orderAccess(this.db.manager,actor,delivery.orderId); return delivery; }
  async update(id: number,dto: UpdateDeliveryDto) { nonEmpty(dto); const delivery=await find(this.db.manager,Delivery,{deliveryId:id},'Delivery'); return this.db.getRepository(Delivery).save({...delivery,...dto}); }
}
