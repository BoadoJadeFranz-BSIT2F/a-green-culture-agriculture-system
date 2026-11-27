import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateOrderDto {
  @ValidateIf((_o,v) => v !== undefined) @IsInt() @Min(1) @Max(2147483647)
  userId?: number;
}

export class AddDetailDto {
  @IsInt() @Min(1) @Max(2147483647)
  orderId: number;
  @IsInt() @Min(1) @Max(2147483647)
  productId: number;
  @IsInt() @Min(1) @Max(2147483647)
  quantity: number;
}

export class DemoOrderPaymentDto {
  @IsIn(['bank','e_wallet','cod']) method: 'bank' | 'e_wallet' | 'cod';
}
