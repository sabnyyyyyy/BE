import {
  Controller,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Get,
} from '@nestjs/common';

import { OrganizersService } from './organizers.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

import { UserRole } from '../users/entities/user.entity';

import { ApplyOrganizerDto } from './dto/apply-organizer.dto';

@Controller('organizers')
export class OrganizersController {
  constructor(
    private readonly organizersService: OrganizersService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('apply')
  apply(
    @CurrentUser() user: any,
    @Body() dto: ApplyOrganizerDto,
  ) {
    return this.organizersService.apply(
      user.userId,
      dto,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMyApplication(
    @CurrentUser() user: any,
  ) {
    return this.organizersService.getMyApplication(
      user.userId,
    );
  }

  @Roles(UserRole.ADMIN)
  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )
  @Patch(':id/approve')
  approve(
    @Param('id') id: string,
  ) {
    return this.organizersService.approve(
      id,
    );
  }

  @Roles(UserRole.ADMIN)
  @UseGuards(
    JwtAuthGuard,
    RolesGuard,
  )
  @Patch(':id/reject')
  reject(
    @Param('id') id: string,
  ) {
    return this.organizersService.reject(
      id,
    );
  }
}