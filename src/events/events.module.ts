import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EventsController } from './events.controller';
import { EventsService } from './events.service';

import { Event } from './entities/event.entity';

import { OrganizerApplication }
from '../organizers/entities/organizer-application.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Event,
      OrganizerApplication,
    ]),
  ],
  controllers: [
    EventsController,
  ],
  providers: [
    EventsService,
  ],
})
export class EventsModule {}