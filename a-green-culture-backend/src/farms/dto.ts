import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateFarmDto {
  @IsString() @IsNotEmpty() @MaxLength(100)
  farmName: string;
  @IsString() @IsNotEmpty() @MaxLength(255)
  farmLocation: string;
  @IsOptional() @IsString() @MaxLength(2000)
  farmDescription?: string | null;
}

export class ReplaceFarmDto {
  @IsString() @IsNotEmpty() @MaxLength(100)
  farmName: string;
  @IsString() @IsNotEmpty() @MaxLength(255)
  farmLocation: string;
  @IsOptional() @IsString() @MaxLength(2000)
  farmDescription?: string | null;
}
