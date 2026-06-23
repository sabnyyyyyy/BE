import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { BadRequestException } from '@nestjs/common';

import {
  OrganizerApplication,
  OrganizerStatus,
} from '../organizers/entities/organizer-application.entity';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,

    @InjectRepository(
      OrganizerApplication,
    )
    private readonly organizerRepository:
      Repository<OrganizerApplication>,
  ) {}

  async create(
    organizerId: string,
    dto: CreateEventDto,
  ) {
    const organizer =
      await this.organizerRepository.findOne({
        where: {
          userId: organizerId,
        },
      });

    if (!organizer) {
      throw new BadRequestException(
        'Organizer application not found',
      );
    }

    if (
      organizer.status !==
      OrganizerStatus.APPROVED
    ) {
      throw new BadRequestException(
        'Organizer not approved',
      );
    }

    const event =
      this.eventRepository.create({
        organizerId,
        title: dto.title,
        description: dto.description,
        location: dto.location,
        eventDate: new Date(
          dto.eventDate,
        ),
        ticketPrice:
          dto.ticketPrice,
        totalTickets:
          dto.totalTickets,
      });

    await this.eventRepository.save(
      event,
    );

    return {
      success: true,
      eventId: event.id,
    };
  }
}