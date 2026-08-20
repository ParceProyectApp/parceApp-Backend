// src/modules/events/events.repository.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';

@Injectable()
export class EventsRepository {
  constructor(
    @InjectRepository(Event)
    private readonly repository: Repository<Event>,
  ) {}

  async create(eventData: Partial<Event>): Promise<Event> {
    const event = this.repository.create(eventData);
    return await this.repository.save(event);
  }

  async findAll(restaurantId?: string): Promise<Event[]> {
    if (restaurantId) {
      return await this.repository.find({
        where: { restaurant_id: restaurantId, isActive: true },
        relations: { restaurant: true },
      });
    }
    return await this.repository.find({
      where: { isActive: true },
      relations: { restaurant: true },
    });
  }

  async findOne(id: string): Promise<Event | null> {
    return await this.repository.findOne({
      where: { id },
      relations: { restaurant: true },
    });
  }

  async update(id: string, eventData: Partial<Event>): Promise<Event> {
    await this.repository.update(id, eventData);
    const event = await this.findOne(id);
    if (!event) {
      throw new Error(`Event with ID ${id} not found after update`);
    }
    return event;
  }

  async remove(id: string): Promise<void> {
    await this.repository.update(id, { isActive: false });
  }

  async findByRestaurant(restaurantId: string): Promise<Event[]> {
    return await this.repository.find({
      where: { restaurant_id: restaurantId, isActive: true },
      relations: { restaurant: true },
      order: { createdAt: 'DESC' },
    });
  }
}
