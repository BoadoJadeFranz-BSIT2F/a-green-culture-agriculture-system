import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/user.entity';
import { LoginDto } from './dto';
@Injectable()
export class AuthService {
  constructor(private readonly db: DataSource,private readonly jwt: JwtService) {}
  async login(dto: LoginDto) {
    const user=await this.db.getRepository(User).createQueryBuilder('u').addSelect('u.password').where('u.email = :email',{email:dto.email}).getOne();
    if(!user || !(await bcrypt.compare(dto.password,user.password))) throw new UnauthorizedException('Invalid email or password');
    const {password,...safe}=user;
    return {accessToken:await this.jwt.signAsync({sub:user.userId,email:user.email,role:user.userRole}),tokenType:'Bearer',user:safe};
  }
}
