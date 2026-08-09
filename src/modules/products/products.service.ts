// src/modules/products/products.service.ts
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private productsRepository: ProductsRepository) {}

  async findAll(page: number = 1, limit: number = 10) {
    return this.productsRepository.findAll(page, limit);
  }

  async findOne(id: string) {
    const product = await this.productsRepository.findOne(id);
    if (!product) {
      throw new NotFoundException('Producto no encontrado');
    }
    return product;
  }

  async create(createProductDto: CreateProductDto) {
    try {
      return await this.productsRepository.create(createProductDto);
    } catch (error) {
      throw new BadRequestException(`Error al crear producto: ${error.message}`);
    }
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    try {
      const product = await this.productsRepository.update(id, updateProductDto);
      if (!product) {
        throw new NotFoundException('Producto no encontrado');
      }
      return product;
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new BadRequestException(`Error al actualizar producto: ${error.message}`);
    }
  }

  async remove(id: string) {
    try {
      return await this.productsRepository.remove(id);
    } catch (error) {
      throw new NotFoundException('Producto no encontrado');
    }
  }
}
