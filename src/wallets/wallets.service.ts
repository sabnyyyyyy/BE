import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  Keypair,
  Connection,
  PublicKey,
  LAMPORTS_PER_SOL,
} from '@solana/web3.js';

import { ConfigService } from '@nestjs/config';

import { Wallet } from './entities/wallet.entity';
import { encrypt } from '../common/utils/encryption';

@Injectable()
export class WalletsService {
  constructor(
    @InjectRepository(Wallet)
    private readonly walletRepository: Repository<Wallet>,

    private readonly configService: ConfigService,
  ) {}

  private getConnection() {
    const rpcUrl =
      this.configService.get<string>(
        'SOLANA_RPC_URL',
      );

    console.log('RPC URL:', rpcUrl);

    return new Connection(
      rpcUrl!,
      'confirmed',
    );
  }

  async getMyWallet(userId: string) {
    const wallet =
      await this.walletRepository.findOne({
        where: { userId },
      });

    if (!wallet) {
      return null;
    }

    return {
      id: wallet.id,
      publicKey: wallet.publicKey,
      createdAt: wallet.createdAt,
    };
  }

  async getMyBalance(userId: string) {
    const wallet =
      await this.walletRepository.findOne({
        where: { userId },
      });

    if (!wallet) {
      return null;
    }

    const connection =
      this.getConnection();

    const balance =
      await connection.getBalance(
        new PublicKey(wallet.publicKey),
      );

    return {
      publicKey: wallet.publicKey,
      balanceSOL:
        balance / LAMPORTS_PER_SOL,
    };
  }

  async requestAirdrop(userId: string) {
    const wallet =
      await this.walletRepository.findOne({
        where: { userId },
      });

    if (!wallet) {
      return null;
    }

    try {
      const connection =
        this.getConnection();

      const signature =
        await connection.requestAirdrop(
          new PublicKey(wallet.publicKey),
          2 * LAMPORTS_PER_SOL,
        );

      await connection.confirmTransaction(
        signature,
        'confirmed',
      );

      return {
        success: true,
        signature,
        amountSOL: 2,
        publicKey: wallet.publicKey,
      };
    } catch (error) {
      return {
        success: false,
        message:
          'Devnet faucet unavailable',
      };
    }
  }

  async createWallet(userId: string) {
    const existingWallet =
      await this.walletRepository.findOne({
        where: { userId },
      });

    if (existingWallet) {
      return {
        publicKey:
          existingWallet.publicKey,
      };
    }

    const keypair = Keypair.generate();

    const publicKey =
      keypair.publicKey.toBase58();

    const encryptedPrivateKey = encrypt(
      JSON.stringify(
        Array.from(keypair.secretKey),
      ),
    );

    const wallet =
      this.walletRepository.create({
        userId,
        publicKey,
        encryptedPrivateKey,
      });

    await this.walletRepository.save(wallet);

    return {
      publicKey,
    };
  }
  async getTransactions(userId: string) {
  const wallet =
    await this.walletRepository.findOne({
      where: { userId },
    });

  if (!wallet) {
    return null;
  }

  const connection =
    this.getConnection();

  const signatures =
    await connection.getSignaturesForAddress(
      new PublicKey(wallet.publicKey),
      {
        limit: 10,
      },
    );

  return signatures.map((tx) => ({
    signature: tx.signature,
    slot: tx.slot,
    blockTime: tx.blockTime,
    confirmationStatus:
      tx.confirmationStatus,
  }));
}
}