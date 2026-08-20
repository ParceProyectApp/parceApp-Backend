// src/modules/events/dto/create-event.dto.ts
import { IsString, IsOptional, IsEnum, IsDateString, IsUUID, Matches } from 'class-validator';
import { EventType } from '../entities/event.entity';

export class CreateEventDto {
  @IsString()
  name_events: string;

  @IsEnum(EventType)
  type_events: EventType;

  @IsOptional()
  @IsString()
  description_events?: string;

  @IsOptional()
  @IsString()
  conditions_events?: string;

  @IsOptional()
  @IsDateString()
  start_date?: string;

  @IsOptional()
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/, {
    message: 'start_time must be in HH:mm:ss format'
  })
  start_time?: string;

  @IsOptional()
  @IsDateString()
  end_date?: string;

  @IsOptional()
  @Matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/, {
    message: 'end_time must be in HH:mm:ss format'
  })
  end_time?: string;

  @IsOptional()
  @IsString()
  event_image?: string;

  @IsOptional()
  @IsUUID()
  restaurant_id?: string;
}
