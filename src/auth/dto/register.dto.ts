import { IsEmail, IsNotEmpty, IsOptional, IsString, IsIn } from 'class-validator';

export class RegisterDto {

  @IsString()
  name: string;
  
  @IsEmail()
  email: string;

  @IsNotEmpty()
  password: string;

  @IsOptional()
  @IsIn(['user', 'admin'])
  role?: string;
}
