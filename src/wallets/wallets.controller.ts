import {
  Controller,
  Get,
  Post,
  UseGuards,
} from '@nestjs/common';

import { WalletsService } from './wallets.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@Controller('wallets')
export class WalletsController {
  constructor(
    private readonly walletsService: WalletsService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMyWallet(
    @CurrentUser() user: any,
  ) {
    return this.walletsService.getMyWallet(
      user.userId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('balance')
  getBalance(
    @CurrentUser() user: any,
  ) {
    return this.walletsService.getMyBalance(
      user.userId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('airdrop')
  airdrop(
    @CurrentUser() user: any,
  ) {
    return this.walletsService.requestAirdrop(
      user.userId,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('transactions')
  getTransactions(
    @CurrentUser() user: any,
  ) {
    return this.walletsService.getTransactions(
      user.userId,
    );
  }
}