import { IsString, IsNotEmpty, MaxLength, MinLength, IsEmail, Matches, IsIn, IsInt, Min, Max, IsOptional, ValidateIf, IsDateString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class RegisterDto {
  @IsString() @IsNotEmpty() @MaxLength(50)
  firstName: string;
  @IsString() @IsNotEmpty() @MaxLength(50)
  lastName: string;
  @Transform(({value}) => typeof value === 'string' ? value.trim().toLowerCase() : value) @IsEmail() @MaxLength(100)
  email: string;
  @IsString() @MinLength(8) @MaxLength(72) @Matches(/^[\x20-\x7E]+$/, {message: "Password must use printable ASCII characters"}) @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {message: "Password needs a letter and a number"})
  password: string;
  @Matches(/^\+?[0-9]{7,15}$/) @MaxLength(15)
  contactNumber: string;
}

export class CreateUserDto {
  @IsString() @IsNotEmpty() @MaxLength(50)
  firstName: string;
  @IsString() @IsNotEmpty() @MaxLength(50)
  lastName: string;
  @Transform(({value}) => typeof value === 'string' ? value.trim().toLowerCase() : value) @IsEmail() @MaxLength(100)
  email: string;
  @IsString() @MinLength(8) @MaxLength(72) @Matches(/^[\x20-\x7E]+$/, {message: "Password must use printable ASCII characters"}) @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {message: "Password needs a letter and a number"})
  password: string;
  @Matches(/^\+?[0-9]{7,15}$/) @MaxLength(15)
  contactNumber: string;
  @IsIn(['consumer','farmer'])
  userRole: 'consumer' | 'farmer';
}

export class DemoPaymentPreferencesDto {
  @ValidateIf((_o,v) => v !== null) @IsIn(['Demo Rural Bank','Demo Community Bank'])
  bankProvider: string | null;
  @ValidateIf((_o,v) => v !== null) @IsIn(['Demo Green Wallet','Demo Farm Wallet'])
  walletProvider: string | null;
}
