import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateProductDto {
  @IsInt() @Min(1) @Max(2147483647)
  farmId: number;
  @IsString() @IsNotEmpty() @MaxLength(100)
  productName: string;
  @IsString() @IsNotEmpty() @MaxLength(50)
  category: string;
  @Transform(({value}) => typeof value === "number" ? String(value) : value) @Matches(/^\d{1,8}(\.\d{1,2})?$/, {message: "Price must be a non-negative amount with up to two decimal places"})
  price: string;
  @IsOptional() @IsString() @MaxLength(2000)
  description?: string | null;
}

export class UpdateProductDto {
  @ValidateIf((_o,v) => v !== undefined) @IsString() @IsNotEmpty() @MaxLength(100)
  productName?: string;
  @ValidateIf((_o,v) => v !== undefined) @IsString() @IsNotEmpty() @MaxLength(50)
  category?: string;
  @ValidateIf((_o,v) => v !== undefined) @Transform(({value}) => typeof value === "number" ? String(value) : value) @Matches(/^\d{1,8}(\.\d{1,2})?$/, {message: "Price must be a non-negative amount with up to two decimal places"})
  price?: string;
  @IsOptional() @IsString() @MaxLength(2000)
  description?: string | null;
}

export class ProductQueryDto {
  @IsOptional() @IsString() @IsNotEmpty() @MaxLength(50)
  category?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100000)
  page?: number;
}
