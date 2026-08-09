// src/modules/products/products.repository.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(Product)
    private readonly ormRepository: Repository<Product>,
  ) {}

  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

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
    const product = await this.ormRepository.findOne({ where: { id } });

    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }

    return product;
  }

  async create(createProductDto: any) {
    const newProduct = this.ormRepository.create(createProductDto);
    return await this.ormRepository.save(newProduct);
  }

  async update(id: string, updateProductDto: any) {
    const product = await this.findOne(id);
    const updated = this.ormRepository.merge(product, updateProductDto);
    return await this.ormRepository.save(updated);
  }

  async remove(id: string) {
    const product = await this.findOne(id);
    await this.ormRepository.remove(product);

    return { message: 'Producto eliminado correctamente' };
  }
}
