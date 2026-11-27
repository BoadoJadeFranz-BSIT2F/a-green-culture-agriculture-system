import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { OrdersService } from './orders.service';
import { AddDetailDto } from './dto';
@Controller('order-details')
export class OrderDetailsController {
  constructor(private readonly service: OrdersService) {}
  @Roles('consumer') @Post() add(@CurrentUser() actor: Actor,@Body() dto: AddDetailDto) { return this.service.add(actor,dto); }
}
