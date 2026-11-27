import { Injectable, CanActivate, ExecutionContext, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
import { User } from '../users/user.entity';
import { Actor, Role } from './security';
@Injectable()
export class AccessGuard implements CanActivate {
  constructor(private readonly reflector: Reflector, private readonly jwt: JwtService, private readonly db: DataSource) {}
  async canActivate(ctx: ExecutionContext) {
    const targets = [ctx.getHandler(), ctx.getClass()];
    if (this.reflector.getAllAndOverride<boolean>('public', targets)) return true;
    const req = ctx.switchToHttp().getRequest();
    const [scheme, token, extra] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token || extra) throw new UnauthorizedException('Valid Bearer token required');
    let claims: Actor;
    try { claims = await this.jwt.verifyAsync<Actor>(token, {algorithms: ['HS256']}); }
    catch { throw new UnauthorizedException('Invalid or expired token'); }
    if (!Number.isInteger(claims.sub)) throw new UnauthorizedException('Invalid token');
    const user = await this.db.getRepository(User).findOneBy({userId: claims.sub});
    if (!user) throw new UnauthorizedException('Account not found');
    req.user = {sub: user.userId, email: user.email, role: user.userRole};
    const roles = this.reflector.getAllAndOverride<Role[]>('roles', targets);
    if (roles && !roles.includes(user.userRole)) throw new ForbiddenException('Role not allowed');
    return true;
  }
}
