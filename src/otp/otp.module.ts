import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OtpService } from './otp.service';
import { OtpController } from './otp.controller';

import { Otp } from './entities/otp.entity';
import { User } from '../users/entities/user.entity';

import { WalletsModule } from '../wallets/wallets.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Otp, User]),
    WalletsModule,
  ],
  controllers: [OtpController],
  providers: [OtpService],
  exports: [OtpService],
})
export class OtpModule {}