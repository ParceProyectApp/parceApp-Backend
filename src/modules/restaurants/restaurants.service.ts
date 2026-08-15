// src/modules/restaurants/restaurants.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { RestaurantsRepository } from './restaurants.repository';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';

@Injectable()
export class RestaurantsService {

  constructor(private readonly restaurantsRepository: RestaurantsRepository) {}

  async findAll(page: number = 1, limit: number = 10) {
    try {
      const result = await this.restaurantsRepository.findAll(page, limit);
      return result;
    } catch (error: any) {
      throw new BadRequestException(`Error al obtener restaurantes: ${error.message}`);
    }
  }

  async create(createRestaurantDto: CreateRestaurantDto) {
    try {
      return await this.restaurantsRepository.create(createRestaurantDto);
    } catch (error: any) {
      throw new BadRequestException(`Error al crear restaurante: ${error.message}`);
    }
  }

  async update(id: string, updateRestaurantDto: UpdateRestaurantDto) {
    try {
      const restaurant = await this.restaurantsRepository.update(id, updateRestaurantDto);
      if (!restaurant) {
        throw new NotFoundException('Restaurante no encontrado');
      }
      return restaurant;
    } catch (error: any) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(`Error al actualizar restaurante: ${error.message}`);
    }
  }

  async remove(id: string) {
    try {
      return await this.restaurantsRepository.remove(id);
    } catch (error) {
      throw new NotFoundException('Restaurante no encontrado');
    }
  }

  async claimByCode(code: string, userId: string) {
    try {
      return await this.restaurantsRepository.claimByCode(code, userId);
    } catch (error: any) {
      throw new BadRequestException(error.message);
    }
  }

  async getRestaurantByUserId(userId: string) {
    try {
      return await this.restaurantsRepository.getRestaurantByUserId(userId);
    } catch (error: any) {
      throw new NotFoundException('No se encontró restaurante para este usuario');
    }
  }

  async updateByUserId(userId: string, updateRestaurantDto: UpdateRestaurantDto) {
    try {
      // Primero obtener el restaurante del usuario
      const restaurant = await this.restaurantsRepository.getRestaurantByUserId(userId);
      if (!restaurant) {
        throw new NotFoundException('No se encontró restaurante para este usuario');
      }

      // Actualizar el restaurante usando su ID
      const updatedRestaurant = await this.restaurantsRepository.update(restaurant.id, updateRestaurantDto);
      if (!updatedRestaurant) {
        throw new NotFoundException('Restaurante no encontrado');
      }
      return updatedRestaurant;
    } catch (error: any) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(`Error al actualizar restaurante: ${error.message}`);
    }
  }
}