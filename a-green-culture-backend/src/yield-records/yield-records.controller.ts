import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { YieldRecordsService } from './yield-records.service';
import { CreateYieldDto, YieldQueryDto } from './dto';
@Controller('yield-records')
export class YieldRecordsController {
  constructor(private readonly service: YieldRecordsService) {}
  @Roles('farmer','admin') @Post() create(@CurrentUser() actor: Actor,@Body() dto: CreateYieldDto) { return this.service.create(actor,dto); }
  @Roles('farmer','admin') @Get() list(@CurrentUser() actor: Actor,@Query() query: YieldQueryDto) { return this.service.list(actor,query); }
  @Roles('farmer','admin') @Delete(':id') @HttpCode(204) delete(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.delete(actor,id); }
}
