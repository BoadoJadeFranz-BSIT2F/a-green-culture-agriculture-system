import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateDeliveryDto {
  @IsInt() @Min(1) @Max(2147483647)
  orderId: number;
  @IsOptional() @IsString() @MaxLength(50)
  trackingNumber?: string | null;
  @IsString() @IsNotEmpty() @MaxLength(255)
  deliveryAddress: string;
  @IsIn(['pending','shipped','delivered'])
  deliveryStatus: string;
  @IsOptional() @Matches(/^\d{4}-\d{2}-\d{2}$/) @IsDateString({strict: true})
  estimatedDeliveryDate?: string | null;
}

export class UpdateDeliveryDto {
  @IsOptional() @IsString() @MaxLength(50)
  trackingNumber?: string | null;
  @ValidateIf((_o,v) => v !== undefined) @IsIn(['pending','shipped','delivered'])
  deliveryStatus?: string;
  @IsOptional() @Matches(/^\d{4}-\d{2}-\d{2}$/) @IsDateString({strict: true})
  estimatedDeliveryDate?: string | null;
}
