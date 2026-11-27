import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { DeliveriesService } from './deliveries.service';
import { CreateDeliveryDto, UpdateDeliveryDto } from './dto';
@Controller('deliveries')
export class DeliveriesController {
  constructor(private readonly service: DeliveriesService) {}
  @Roles('admin') @Post() create(@Body() dto: CreateDeliveryDto) { return this.service.create(dto); }
  @Roles('consumer','admin') @Get(':id') get(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.get(actor,id); }
  @Roles('admin') @Patch(':id') update(@Param('id',ParseIntPipe) id: number,@Body() dto: UpdateDeliveryDto) { return this.service.update(id,dto); }
}
