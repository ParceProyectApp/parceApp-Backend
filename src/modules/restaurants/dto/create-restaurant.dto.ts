// src/modules/restaurants/dto/create-restaurant.dto.ts
import { IsString, IsOptional, IsEnum, IsEmail, MinLength, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRestaurantDto {

  // informacion del superadmin
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @IsString()
  @MinLength(2)
  name: string;

  @IsNotEmpty({ message: 'El nit/rut es requerido' })
  @IsString()
  nit_rut: string;

  @IsNotEmpty({ message: 'La direccion es requerida' })
  @IsString()
  address: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNotEmpty({ message: 'La latitud es requerida' })
  @IsString()
  latitude: string;

  @IsNotEmpty({ message: 'La longitud es requerida' })
  @IsString()
  longitude: string;

  // informacion del Owner Restaurant
  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  hours?: string; // O el tipo de dato que uses para las horas

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsString()
  rating?: string;

  @IsOptional()
  @IsString()
  reviews?: string;

  @IsOptional()
  @IsString()
  priceRange?: string;

  @IsOptional()
  @IsString()
  monthlyOrders?: string;
}


