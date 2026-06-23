import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Otp } from './entities/otp.entity';
import { User } from '../users/entities/user.entity';
import { VerifyOtpDto } from '../auth/dto/verify-otp.dto';
import { WalletsService } from '../wallets/wallets.service';
import * as argon2 from 'argon2';

@Injectable()
export class OtpService {
  constructor(
    @InjectRepository(Otp)
    private readonly otpRepository: Repository<Otp>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly walletsService: WalletsService,
  ) {}

  async createOtp(email: string) {
    await this.otpRepository.delete({
      email,
    });

    const code = Math.floor(
      100000 + Math.random() * 900000,
    ).toString();

    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 10);

   const codeHash = await argon2.hash(code);

const otp = this.otpRepository.create({
  email,
  code: codeHash,
  expiresAt,
});

    await this.otpRepository.save(otp);

    return code;
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const otp = await this.otpRepository.findOne({
      where: {
        email: dto.email,
      },
    });

    if (!otp) {
      throw new BadRequestException('OTP not found');
    }

    if (otp.attempts >= 5) {
      throw new BadRequestException(
        'Too many attempts. Request a new OTP.',
      );
    }

    const isValidOtp = await argon2.verify(
  otp.code,
  dto.code,
);

if (!isValidOtp) {
  otp.attempts += 1;

  await this.otpRepository.save(otp);

  throw new BadRequestException(
    `Invalid OTP. Attempts: ${otp.attempts}/5`,
  );
}

if (!isValidOtp) {
      await this.otpRepository.save(otp);

      throw new BadRequestException(
        `Invalid OTP. Attempts: ${otp.attempts}/5`,
      );
    }

    if (new Date() > otp.expiresAt) {
      throw new BadRequestException('OTP expired');
    }

    const user = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    user.isVerified = true;

    await this.userRepository.save(user);

    const wallet =
      await this.walletsService.createWallet(
        user.id,
      );

    await this.otpRepository.remove(otp);

    return {
      success: true,
      message: 'OTP verified successfully',
      wallet,
    };
  }
}