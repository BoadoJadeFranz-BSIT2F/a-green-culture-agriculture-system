import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto';
@Controller('payments')
export class PaymentsController {
  constructor(private readonly service: PaymentsService) {}
  @Roles('admin') @Post() create(@Body() dto: CreatePaymentDto) { return this.service.create(dto); }
  @Roles('consumer','admin') @Get(':id') get(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.get(actor,id); }
  @Roles('admin') @Patch(':id/paid') paid(@Param('id',ParseIntPipe) id: number) { return this.service.markPaid(id); }
}
