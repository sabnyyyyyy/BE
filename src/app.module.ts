import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import {
  ThrottlerModule,
  ThrottlerGuard,
} from '@nestjs/throttler';
import { Event }
from './events/entities/event.entity';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { WalletsModule } from './wallets/wallets.module';
import { OtpModule } from './otp/otp.module';

import { User } from './users/entities/user.entity';
import { Wallet } from './wallets/entities/wallet.entity';
import { Otp } from './otp/entities/otp.entity';
import { ConfigModule } from '@nestjs/config';
import { OrganizersModule } from './organizers/organizers.module';
import { EventsModule } from './events/events.module';
import { OrganizerApplication }
from './organizers/entities/organizer-application.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
  isGlobal: true,
}),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 20,
      },
    ]),

    TypeOrmModule.forRoot({
  type: 'postgres',

  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  entities: [
  User,
  Wallet,
  Otp,
  OrganizerApplication,
  Event,
],

  synchronize: true,
}),

    AuthModule,
    UsersModule,
    WalletsModule,
    OtpModule,
    OrganizersModule,
    EventsModule,
  ],

  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}