import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { FarmsService } from './farms.service';
import { CreateFarmDto, ReplaceFarmDto } from './dto';
@Controller('farms')
export class FarmsController {
  constructor(private readonly service: FarmsService) {}
  @Get() list() { return this.service.list(); }
  @Get(':id') get(@Param('id',ParseIntPipe) id: number) { return this.service.get(id); }
  @Roles('farmer') @Post() create(@CurrentUser() actor: Actor,@Body() dto: CreateFarmDto) { return this.service.create(actor,dto); }
  @Roles('farmer','admin') @Put(':id') replace(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number,@Body() dto: ReplaceFarmDto) { return this.service.replace(actor,id,dto); }
  @Roles('farmer','admin') @Delete(':id') @HttpCode(204) delete(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.delete(actor,id); }
}
