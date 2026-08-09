// src/modules/restaurants/restaurants.repository.ts
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';
import { Restaurant, RestaurantStatus } from './entities/restaurant.entity';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';

@Injectable()
export class RestaurantsRepository {
  constructor(
    @InjectRepository(Restaurant)
    private readonly ormRepository: Repository<Restaurant>,
  ) {}

  private generateActivationCode(): string {
    return `PRC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  }

  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [data, total] = await this.ormRepository.findAndCount({
      skip,
      take: limit,
      relations: { owner: true },
      order: { createdAt: 'DESC' },
    });

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const restaurant = await this.ormRepository.findOne({
      where: { id },
      relations: { owner: true },
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurante no encontrado');
    }

    return restaurant;
  }

  async create(createRestaurantDto: CreateRestaurantDto) {
    const { name, nit_rut, address, latitude, longitude } = createRestaurantDto;

    const existing = await this.ormRepository.findOne({ where: { nit_rut } });
    if (existing) {
      throw new ConflictException('Ya existe un restaurante registrado con este NIT/RUT');
    }

    const activationCode = this.generateActivationCode();

    const newRestaurant = new Restaurant();
    newRestaurant.name = name;
    newRestaurant.nit_rut = nit_rut;
    newRestaurant.address = address;
    if (latitude !== undefined) newRestaurant.latitude = parseFloat(latitude);
    if (longitude !== undefined) newRestaurant.longitude = parseFloat(longitude);
    newRestaurant.activation_code = activationCode;
    newRestaurant.status = RestaurantStatus.PENDING_ACTIVATION;

    const data = await this.ormRepository.save(newRestaurant);

    return {
      message: 'Restaurante creado exitosamente para asignación externa',
      restaurant: data,
    };
  }

  async update(id: string, updateRestaurantDto: any) {
    const restaurant = await this.findOne(id);
    const updated = this.ormRepository.merge(restaurant, updateRestaurantDto);
    return await this.ormRepository.save(updated);
  }

  async remove(id: string) {
    const restaurant = await this.findOne(id);
    await this.ormRepository.remove(restaurant);

    return { message: 'Restaurante eliminado correctamente' };
  }

  async claimByCode(code: string, userId: string) {
    const cleanCode = code.toUpperCase().trim();

    const restaurant = await this.ormRepository.findOne({
      where: { activation_code: cleanCode },
    });

    if (!restaurant) {
      throw new BadRequestException('Código de activación inválido');
    }

    if (restaurant.status !== RestaurantStatus.PENDING_ACTIVATION || restaurant.user_id !== null) {
      throw new BadRequestException('Este restaurante ya ha sido activado por otro usuario.');
    }

    restaurant.user_id = userId;
    restaurant.status = RestaurantStatus.ACTIVE;

    const updatedRestaurant = await this.ormRepository.save(restaurant);

    return {
      message: 'Restaurante reclamado exitosamente',
      restaurant: updatedRestaurant,
    };
  }

  async getRestaurantByUserId(userId: string) {
    const restaurant = await this.ormRepository.findOne({
      where: {
        user_id: userId,
        status: RestaurantStatus.ACTIVE,
      },
    });

    if (!restaurant) {
      throw new NotFoundException('No se encontró restaurante activo para este usuario');
    }

    return restaurant;
  }
}