// src/modules/events/events.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { EventsRepository } from './events.repository';
import { CreateEventDto } from './dto/create-event.dto';
import { Event } from './entities/event.entity';

@Injectable()
export class EventsService {
  constructor(private readonly eventsRepository: EventsRepository) {}

  async create(createEventDto: CreateEventDto): Promise<Event> {
    const eventData = this.convertDtoToEntity(createEventDto);
    return await this.eventsRepository.create(eventData);
  }

  async findAll(restaurantId?: string): Promise<Event[]> {
    return await this.eventsRepository.findAll(restaurantId);
  }

  async findOne(id: string): Promise<Event> {
    const event = await this.eventsRepository.findOne(id);
    if (!event) {
      throw new NotFoundException(`Event with ID ${id} not found`);
    }
    return event;
  }

  async update(id: string, updateEventDto: Partial<CreateEventDto>): Promise<Event> {
    await this.findOne(id);
    const eventData = this.convertDtoToEntity(updateEventDto);
    
    return await this.eventsRepository.update(id, eventData);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.eventsRepository.remove(id);
  }

  async findByRestaurant(restaurantId: string): Promise<Event[]> {
    return await this.eventsRepository.findByRestaurant(restaurantId);
  }

  private convertDtoToEntity(dto: Partial<CreateEventDto>): Partial<Event> {
    const entity: Partial<Event> = {};

    if (dto.name_events) entity.name_events = dto.name_events;
    if (dto.type_events) entity.type_events = dto.type_events;
    if (dto.description_events) entity.description_events = dto.description_events;
    if (dto.conditions_events) entity.conditions_events = dto.conditions_events;
    if (dto.event_image) entity.event_image = dto.event_image;
    if (dto.restaurant_id) entity.restaurant_id = dto.restaurant_id;

    if (dto.start_date) {
      entity.start_date = new Date(dto.start_date);
    }
    if (dto.start_time) {
      // Keep as string for TIME column type
      entity.start_time = dto.start_time;
    }
    if (dto.end_date) {
      entity.end_date = new Date(dto.end_date);
    }
    if (dto.end_time) {
      // Keep as string for TIME column type
      entity.end_time = dto.end_time;
    }

    return entity;
  }
}
