import { Injectable, BadRequestException, ForbiddenException, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Actor } from '../common/security';
import { find, own, farmAccess, productAccess, orderAccess, today, cents, money, nonEmpty, remove } from '../common/helpers';
import { Payment } from './payment.entity';
import { Order } from '../orders/order.entity';
import { OrderDetail } from '../order-details/order-detail.entity';
import { CreatePaymentDto } from './dto';
@Injectable()
export class PaymentsService {
  constructor(private readonly db: DataSource) {}
  create(dto: CreatePaymentDto) { return this.db.transaction(async em => {
    const orders=em.getRepository(Order); const order=await orders.findOne({where:{orderId:dto.orderId},lock:{mode:'pessimistic_write'}});
    if(!order) throw new NotFoundException('Order not found');
    const repo=em.getRepository(Payment); if(await repo.findOneBy({orderId:dto.orderId})) throw new ConflictException('Payment already exists');
    if(!(await em.getRepository(OrderDetail).countBy({orderId:dto.orderId}))) throw new BadRequestException('Order must contain items');
    if(dto.amount!==undefined && cents(dto.amount)!==cents(order.totalAmount)) throw new BadRequestException('Amount must match order total');
    const payment=await repo.save(repo.create({...dto,amount:order.totalAmount,paymentDate:dto.paymentStatus==='paid'?today():null}));
    order.orderStatus=dto.paymentStatus==='paid'?'paid':'awaiting_payment'; await orders.save(order); return payment;
  }); }
  async get(actor: Actor,id: number) { const payment=await find(this.db.manager,Payment,{paymentId:id},'Payment'); await orderAccess(this.db.manager,actor,payment.orderId); return payment; }
  markPaid(id: number) { return this.db.transaction(async em => { const repo=em.getRepository(Payment); const initial=await repo.findOneBy({paymentId:id}); if(!initial) throw new NotFoundException('Payment not found'); const order=await em.getRepository(Order).findOne({where:{orderId:initial.orderId},lock:{mode:'pessimistic_write'}}); if(!order) throw new NotFoundException('Order not found'); const payment=await repo.findOne({where:{paymentId:id},lock:{mode:'pessimistic_write'}}); if(!payment) throw new NotFoundException('Payment not found'); payment.paymentStatus='paid'; payment.paymentDate=payment.paymentDate??today(); await em.getRepository(Order).update({orderId:payment.orderId},{orderStatus:'paid'}); return repo.save(payment); }); }
}
