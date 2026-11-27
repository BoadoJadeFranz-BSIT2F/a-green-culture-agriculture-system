import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class LoginDto {
  @Transform(({value}) => typeof value === 'string' ? value.trim().toLowerCase() : value) @IsEmail() @MaxLength(100)
  email: string;
  @IsString() @IsNotEmpty() @MaxLength(72)
  password: string;
}
