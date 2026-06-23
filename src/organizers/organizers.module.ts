import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OrganizersController } from './organizers.controller';
import { OrganizersService } from './organizers.service';

import { OrganizerApplication } from './entities/organizer-application.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OrganizerApplication,
    ]),
  ],
  controllers: [
    OrganizersController,
  ],
  providers: [
    OrganizersService,
  ],
  exports: [
    OrganizersService,
  ],
})
export class OrganizersModule {}