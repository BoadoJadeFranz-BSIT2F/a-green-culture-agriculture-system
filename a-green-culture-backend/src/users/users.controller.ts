import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { UsersService } from './users.service';
import { CreateUserDto, DemoPaymentPreferencesDto } from './dto';
@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}
  @Roles('admin') @Post() create(@Body() dto: CreateUserDto) { return this.service.create(dto,dto.userRole); }
  @Roles('admin') @Get() list() { return this.service.list(); }
  @Roles('consumer') @Get('me/demo-payment-methods') demoPreferences(@CurrentUser() actor: Actor) { return this.service.demoPreferences(actor); }
  @Roles('consumer') @Put('me/demo-payment-methods') saveDemoPreferences(@CurrentUser() actor: Actor,@Body() dto: DemoPaymentPreferencesDto) { return this.service.saveDemoPreferences(actor,dto); }
  @Get(':id') get(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.get(actor,id); }
}
