import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto';
@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}
  @Public() @Get() list(@Query() query: ProductQueryDto) { return this.service.list(query); }
  @Public() @Get(':id') get(@Param('id',ParseIntPipe) id: number) { return this.service.get(id); }
  @Roles('farmer') @Post() create(@CurrentUser() actor: Actor,@Body() dto: CreateProductDto) { return this.service.create(actor,dto); }
  @Roles('farmer','admin') @Patch(':id') update(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number,@Body() dto: UpdateProductDto) { return this.service.update(actor,id,dto); }
  @Roles('farmer','admin') @Delete(':id') @HttpCode(204) delete(@CurrentUser() actor: Actor,@Param('id',ParseIntPipe) id: number) { return this.service.delete(actor,id); }
}
