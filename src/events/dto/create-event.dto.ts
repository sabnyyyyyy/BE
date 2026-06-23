import {
  IsString,
  IsNumber,
  IsDateString,
} from 'class-validator';

export class CreateEventDto {
  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsString()
  location!: string;

  @IsDateString()
  eventDate!: string;

  @IsNumber()
  ticketPrice!: number;

  @IsNumber()
  totalTickets!: number;
}