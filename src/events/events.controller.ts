import {
  Controller,
  Post,
  Body,
  UseGuards,
} from '@nestjs/common';

import { EventsService } from './events.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

import { CreateEventDto } from './dto/create-event.dto';

@Controller('events')
export class EventsController {
  constructor(
    private readonly eventsService: EventsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @CurrentUser() user: any,
    @Body() dto: CreateEventDto,
  ) {
    return this.eventsService.create(
      user.userId,
      dto,
    );
  }
}