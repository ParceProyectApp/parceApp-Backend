// src/modules/users/dto/create-user.dto.ts
import { IsEmail, IsString, IsOptional, IsEnum, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'juan@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123!' })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({ enum: ['OWNER', 'ADMIN'], default: 'OWNER' })
  @IsOptional()
  @IsEnum(['OWNER', 'ADMIN'])
  role?: string;
}