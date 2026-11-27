import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';
export type Role = 'consumer' | 'farmer' | 'admin';
export interface Actor { sub: number; email: string; role: Role }
export const Public = () => SetMetadata('public', true);
export const Roles = (...roles: Role[]) => SetMetadata('roles', roles);
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext): Actor => ctx.switchToHttp().getRequest().user);
