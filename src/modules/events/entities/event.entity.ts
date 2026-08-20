// src/modules/events/entities/event.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn
} from 'typeorm';
import { Restaurant } from '../../restaurants/entities/restaurant.entity';

export enum EventType {
  DESCUENTO = 'Descuento',
  ESPECTACULO = 'Espectáculo',
  OFERTA_RELAMPAGO = 'Oferta Relámpago',
  MENU_ESPECIAL = 'Menú Especial',
}

@Entity('events')
export class Event {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name_events: string;

  @Column({
    type: 'enum',
    enum: EventType,
  })
  type_events: EventType;

  @Column({ type: 'text', nullable: true })
  description_events: string;

  @Column({ nullable: true })
  conditions_events: string;

  @Column({ type: 'date', nullable: true })
  start_date: Date;

  @Column({ type: 'time', nullable: true })
  start_time: string;

  @Column({ type: 'date', nullable: true })
  end_date: Date;

  @Column({ type: 'time', nullable: true })
  end_time: string;

  @Column({ nullable: true })
  event_image: string;

  // Relación con el restaurante
  @ManyToOne(() => Restaurant, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @Column({ nullable: true })
  restaurant_id: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
