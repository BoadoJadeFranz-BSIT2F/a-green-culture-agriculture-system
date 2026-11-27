import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { InventoriesService } from './inventories.service';
import { UpdateInventoryDto } from './dto';
@Controller('inventories')
export class InventoriesController {
  constructor(private readonly service: InventoriesService) {}
  @Roles('farmer','admin') @Get() list(@CurrentUser() actor: Actor) { return this.service.list(actor); }
  @Roles('farmer','admin') @Get(':id') get(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.get(actor,id); }
  @Roles('farmer','admin') @Patch(':id') update(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number,@Body() dto: UpdateInventoryDto) { return this.service.update(actor,id,dto); }
}
