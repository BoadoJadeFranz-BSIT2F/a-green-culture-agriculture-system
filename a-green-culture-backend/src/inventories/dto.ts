import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class UpdateInventoryDto {
  @IsInt() @Min(0) @Max(2147483647)
  stockQuantity: number;
}
