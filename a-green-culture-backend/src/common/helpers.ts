import { NotFoundException, ForbiddenException, BadRequestException, ConflictException } from '@nestjs/common';
import { EntityManager, EntityTarget, ObjectLiteral, FindOptionsWhere } from 'typeorm';
import { Actor } from './security';
import { Farm } from '../farms/farm.entity';
import { Product } from '../products/product.entity';
import { Order } from '../orders/order.entity';
export async function find<T extends ObjectLiteral>(em: EntityManager, entity: EntityTarget<T>, where: FindOptionsWhere<T>, label: string): Promise<T> {
  const row = await em.getRepository(entity).findOneBy(where);
  if (!row) throw new NotFoundException(`${label} not found`);
  return row;
}
export function own(actor: Actor, id: number) { if (actor.role !== 'admin' && actor.sub !== id) throw new ForbiddenException('You do not own this resource'); }
export async function farmAccess(em: EntityManager, actor: Actor, farmId: number) { const farm = await find(em,Farm,{farmId},'Farm'); own(actor,farm.userId); return farm; }
export async function productAccess(em: EntityManager, actor: Actor, productId: number) { const product = await find(em,Product,{productId},'Product'); await farmAccess(em,actor,product.farmId); return product; }
export async function orderAccess(em: EntityManager, actor: Actor, orderId: number) { const order = await find(em,Order,{orderId},'Order'); own(actor,order.userId); return order; }
export function today() { return new Date().toISOString().slice(0,10); }
export function cents(x: string | number) { return Math.round(Number(x)*100); }
export function money(x: number) { if (!Number.isSafeInteger(x) || x < 0 || x > 9999999999) throw new BadRequestException('Amount exceeds allowed range'); return (x/100).toFixed(2); }
export function nonEmpty(body: object) { if (!Object.keys(body).length) throw new BadRequestException('Provide at least one field'); }
export async function remove<T extends ObjectLiteral>(em: EntityManager, entity: EntityTarget<T>, row: T) { try { await em.getRepository(entity).remove(row); } catch(e: any) { if (e.code === 'ER_ROW_IS_REFERENCED_2') throw new ConflictException('Resource has dependent records'); throw e; } }
