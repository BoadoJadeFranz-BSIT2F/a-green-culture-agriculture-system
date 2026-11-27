import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { OrdersService } from './orders.service';
import { CreateOrderDto, DemoOrderPaymentDto } from './dto';
@Controller('orders')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}
  @Roles('consumer') @Post() create(@CurrentUser() actor: Actor,@Body() dto: CreateOrderDto) { return this.service.create(actor,dto); }
  @Roles('consumer','admin') @Get() list(@CurrentUser() actor: Actor) { return this.service.list(actor); }
  @Roles('consumer') @Get('tickets') tickets(@CurrentUser() actor: Actor) { return this.service.tickets(actor); }
  @Roles('consumer') @Post(':id/demo-payment') @HttpCode(200) demoPayment(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number,@Body() dto: DemoOrderPaymentDto) { return this.service.demoPayment(actor,id,dto); }
  @Roles('consumer','admin') @Get(':id') get(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.get(actor,id); }
  @Roles('consumer','admin') @Get(':id/order-details') details(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.details(actor,id); }
}
