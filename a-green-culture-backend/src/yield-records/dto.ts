import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateYieldDto {
  @IsInt() @Min(1) @Max(2147483647)
  farmId: number;
  @IsInt() @Min(1) @Max(2147483647)
  productId: number;
  @Matches(/^\d{4}-\d{2}-\d{2}$/) @IsDateString({strict: true})
  harvestDate: string;
  @IsInt() @Min(0) @Max(2147483647)
  yieldQuantity: number;
  @IsString() @IsNotEmpty() @MaxLength(20)
  yieldStatus: string;
}

export class YieldQueryDto {
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(2147483647)
  farmId?: number;
}
