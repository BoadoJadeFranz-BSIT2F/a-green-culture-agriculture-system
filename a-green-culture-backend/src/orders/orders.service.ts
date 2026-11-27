import { Injectable, BadRequestException, ForbiddenException, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { DataSource, In } from 'typeorm';
import { Actor } from '../common/security';
import { find, own, farmAccess, productAccess, orderAccess, today, cents, money, nonEmpty, remove } from '../common/helpers';
import { Order } from './order.entity';
import { OrderDetail } from '../order-details/order-detail.entity';
import { Product } from '../products/product.entity';
import { Inventory } from '../inventories/inventory.entity';
import { Payment } from '../payments/payment.entity';
import { Delivery } from '../deliveries/delivery.entity';
import { CreateOrderDto, AddDetailDto, DemoOrderPaymentDto } from './dto';
import { DemoPaymentPreference } from '../users/demo-payment-preference.entity';
@Injectable()
export class OrdersService {
  constructor(private readonly db: DataSource) {}
  create(actor: Actor,dto: CreateOrderDto) { if(dto.userId!==undefined) own(actor,dto.userId); const repo=this.db.getRepository(Order); return repo.save(repo.create({userId:actor.sub,orderDate:today(),totalAmount:'0.00',orderStatus:'pending'})); }
  get(actor: Actor,id: number) { return orderAccess(this.db.manager,actor,id); }
  list(actor: Actor) { return this.db.getRepository(Order).find({where:actor.role==='admin'?{}:{userId:actor.sub},order:{orderId:'ASC'}}); }
  // Consumer purchase tickets are derived from existing order relationships.
  // The JWT actor, never a client-supplied userId, defines the visible orders.
  async tickets(actor: Actor) {
    if (actor.role !== 'consumer') throw new ForbiddenException('Consumer account required');
    return this.db.transaction('REPEATABLE READ', async em => {
      const orders = await em.getRepository(Order).find({where:{userId:actor.sub},order:{orderId:'DESC'}});
      if (!orders.length) return [];
      const ids = orders.map(o => o.orderId);
      const [lines, payments, deliveries] = await Promise.all([
        em.getRepository(OrderDetail).find({where:{orderId:In(ids)},relations:{product:true},order:{orderDetailId:'ASC'}}),
        em.getRepository(Payment).findBy({orderId:In(ids)}),
        em.getRepository(Delivery).findBy({orderId:In(ids)})
      ]);
      const itemsByOrder = new Map<number, Array<{orderDetailId:number;productId:number;productName:string;quantity:number;subtotal:string}>>();
      for (const line of lines) {
        const items = itemsByOrder.get(line.orderId) ?? [];
        items.push({orderDetailId:line.orderDetailId,productId:line.productId,productName:line.product.productName,quantity:line.quantity,subtotal:line.subtotal});
        itemsByOrder.set(line.orderId,items);
      }
      const paymentByOrder = new Map(payments.map(p => [p.orderId,p]));
      const deliveryByOrder = new Map(deliveries.map(d => [d.orderId,d]));
      return orders.map(o => ({orderId:o.orderId,userId:o.userId,orderDate:o.orderDate,totalAmount:o.totalAmount,orderStatus:o.orderStatus,items:itemsByOrder.get(o.orderId) ?? [],payment:paymentByOrder.get(o.orderId) ?? null,delivery:deliveryByOrder.get(o.orderId) ?? null}));
    });
  }
  // Demo only: authenticated owner, server-calculated amount, one payment per order.
  demoPayment(actor: Actor,id: number,dto: DemoOrderPaymentDto) { return this.db.transaction(async em => {
    if(actor.role!=='consumer') throw new ForbiddenException('Consumer account required');
    const orders=em.getRepository(Order);
    const order=await orders.findOne({where:{orderId:id},lock:{mode:'pessimistic_write'}});
    if(!order) throw new NotFoundException('Order not found'); own(actor,order.userId);
    if(!['pending','awaiting_payment'].includes(order.orderStatus)) throw new ConflictException('Order is not payable');
    const details=await em.getRepository(OrderDetail).findBy({orderId:id});
    if(!details.length || cents(order.totalAmount)<=0) throw new BadRequestException('Order must contain payable items');
    if(details.reduce((total,line)=>total+cents(line.subtotal),0)!==cents(order.totalAmount)) throw new ConflictException('Order total does not match its items');
    const repo=em.getRepository(Payment);
    const existing=await repo.findOne({where:{orderId:id},lock:{mode:'pessimistic_write'}});
    if(existing && (existing.paymentStatus!=='pending' || existing.paymentMethod==='Demo cash on delivery')) throw new ConflictException('Payment is already completed or cash on delivery is arranged');
    if(await em.getRepository(Delivery).findOneBy({orderId:id})) throw new ConflictException('Delivery has already been arranged');
    const prefs=dto.method==='cod'?null:await em.getRepository(DemoPaymentPreference).findOneBy({userId:actor.sub});
    const paymentMethod=dto.method==='bank'?(prefs?.bankProvider??'Demo bank'):dto.method==='e_wallet'?(prefs?.walletProvider??'Demo e-wallet'):'Demo cash on delivery';
    const paid=dto.method!=='cod';
    const payment=await repo.save(repo.create({...existing,orderId:id,paymentMethod,paymentStatus:paid?'paid':'pending',paymentDate:paid?today():null,amount:order.totalAmount}));
    order.orderStatus=paid?'paid':'awaiting_payment'; await orders.save(order);
    return {orderId:id,orderStatus:order.orderStatus,payment};
  }); }
  async details(actor: Actor,id: number) { await orderAccess(this.db.manager,actor,id); return this.db.getRepository(OrderDetail).find({where:{orderId:id},order:{orderDetailId:'ASC'}}); }
  add(actor: Actor,dto: AddDetailDto) { return this.db.transaction(async em => {
    const orders=em.getRepository(Order); const order=await orders.findOne({where:{orderId:dto.orderId},lock:{mode:'pessimistic_write'}});
    if(!order) throw new NotFoundException('Order not found'); own(actor,order.userId);
    if(order.orderStatus!=='pending') throw new ConflictException('Order has been checked out');
    const product=await find(em,Product,{productId:dto.productId},'Product'); const inventory=em.getRepository(Inventory);
    const inv=await inventory.findOne({where:{productId:dto.productId},lock:{mode:'pessimistic_write'}});
    if(!inv || inv.stockQuantity<dto.quantity) throw new BadRequestException('Insufficient stock');
    const subtotal=money(cents(product.price)*dto.quantity); order.totalAmount=money(cents(order.totalAmount)+cents(subtotal));
    const details=em.getRepository(OrderDetail); const detail=await details.save(details.create({...dto,subtotal}));
    inv.stockQuantity-=dto.quantity; await inventory.save(inv); await orders.save(order); return detail;
  }); }
}
