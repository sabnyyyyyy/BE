import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as argon2 from 'argon2';

import { JwtService } from '@nestjs/jwt';

import {
  User,
  UserRole,
} from '../users/entities/user.entity';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

import { OtpService } from '../otp/otp.service';
import { MailService } from '../mail/mail.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    private readonly otpService: OtpService,

    private readonly mailService: MailService,

    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser =
      await this.userRepository.findOne({
        where: {
          email: dto.email,
        },
      });

    if (existingUser) {
      throw new BadRequestException(
        'Email already registered',
      );
    }

    const passwordHash =
      await argon2.hash(dto.password);

    const user = this.userRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      passwordHash,
      isVerified: false,
    });

    await this.userRepository.save(user);

    const otp =
      await this.otpService.createOtp(
        dto.email,
      );

    await this.mailService.sendOtp(
      dto.email,
      otp,
    );

    return {
      success: true,
      message: 'OTP sent to your email',
      userId: user.id,
    };
  }

  async login(dto: LoginDto) {
    const user =
      await this.userRepository.findOne({
        where: {
          email: dto.email,
        },
      });

    if (!user) {
      throw new BadRequestException(
        'Invalid credentials',
      );
    }

    const isValidPassword =
  await argon2.verify(
    user.passwordHash,
    dto.password,
  );

console.log(
  'PASSWORD VALID:',
  isValidPassword,
);

    if (!isValidPassword) {
      throw new BadRequestException(
        'Invalid credentials',
      );
    }

    if (!user.isVerified) {
      throw new BadRequestException(
        'Email not verified',
      );
    }

    const accessToken =
  await this.jwtService.signAsync({
    sub: user.id,
    email: user.email,
    role: user.role,
  });
  
    return {
      success: true,
      accessToken,
    };
  }

  async registerOrganizer(
  dto: RegisterDto,
) {
  const existingUser =
    await this.userRepository.findOne({
      where: {
        email: dto.email,
      },
    });

  if (existingUser) {
    throw new BadRequestException(
      'Email already registered',
    );
  }

  const passwordHash =
    await argon2.hash(dto.password);

  const user =
    this.userRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      passwordHash,
      isVerified: false,
      role: UserRole.ORGANIZER,
    });

  await this.userRepository.save(user);

  const otp =
    await this.otpService.createOtp(
      dto.email,
    );

  await this.mailService.sendOtp(
    dto.email,
    otp,
  );

  return {
    success: true,
    message:
      'Organizer OTP sent',
    userId: user.id,
  };
}

}