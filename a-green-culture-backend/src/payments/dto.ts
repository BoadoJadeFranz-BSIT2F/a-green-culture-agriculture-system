import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreatePaymentDto {
  @IsInt() @Min(1) @Max(2147483647)
  orderId: number;
  @IsString() @IsNotEmpty() @MaxLength(50)
  paymentMethod: string;
  @IsIn(['pending','paid'])
  paymentStatus: string;
  @ValidateIf((_o,v) => v !== undefined) @Transform(({value}) => typeof value === "number" ? String(value) : value) @Matches(/^\d{1,8}(\.\d{1,2})?$/, {message: "Price must be a non-negative amount with up to two decimal places"})
  amount?: string;
}
