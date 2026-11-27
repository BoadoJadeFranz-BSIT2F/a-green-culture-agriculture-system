import { Controller, Get, Post, Put, Patch, Delete, Body, Param, Query, ParseIntPipe, HttpCode } from '@nestjs/common';
import { Public, Roles, CurrentUser, Actor } from '../common/security';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto';
import { RegisterDto } from '../users/dto';
@Controller('auth')
export class AuthController {
  constructor(private readonly service: AuthService,private readonly users: UsersService) {}
  @Public() @Post('register') register(@Body() dto: RegisterDto) { return this.users.create(dto,'consumer'); }
  @Public() @Post('login') @HttpCode(200) login(@Body() dto: LoginDto) { return this.service.login(dto); }
  @Get('protected') protectedRoute(@CurrentUser() actor: Actor) { return {message:'Protected route accessed successfully',user:actor}; }
}
