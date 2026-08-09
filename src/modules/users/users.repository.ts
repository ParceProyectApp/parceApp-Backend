// src/modules/users/users.repository.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly ormRepository: Repository<User>,
  ) {}

  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    // findAndCount nos da los datos y el total de registros en una sola consulta
    const [data, total] = await this.ormRepository.findAndCount({
      skip,
      take: limit,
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
    const user = await this.ormRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return user;
  }

  async findByEmail(email: string) {
    // Agregamos select explícito si necesitas validar el hash del password en Auth
    return this.ormRepository.findOne({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });
  }

  async create(createUserDto: any) {
    const newUser = this.ormRepository.create(createUserDto);
    const savedUser = await this.ormRepository.save(newUser);
    return savedUser;
  }

  async update(id: string, updateUserDto: any) {
    const user = await this.findOne(id);
    const updatedUser = this.ormRepository.merge(user, updateUserDto);
    return await this.ormRepository.save(updatedUser);
  }

  async remove(id: string) {
    const user = await this.findOne(id);
    await this.ormRepository.remove(user);

    return { message: 'Usuario eliminado correctamente' };
  }
}