import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  OrganizerApplication,
  OrganizerStatus,
} from './entities/organizer-application.entity';


import { ApplyOrganizerDto } from './dto/apply-organizer.dto';

@Injectable()
export class OrganizersService {
  constructor(
    @InjectRepository(
      OrganizerApplication,
    )
    private readonly organizerRepository: Repository<OrganizerApplication>,
  ) {}

  async apply(
    userId: string,
    dto: ApplyOrganizerDto,
  ) {
    const existing =
      await this.organizerRepository.findOne({
        where: { userId },
      });

    if (existing) {
      return {
        success: false,
        message:
          'Organizer application already exists',
      };
    }

    const application =
      this.organizerRepository.create({
        userId,

        fullName: dto.fullName,

        organizationType:
          dto.organizationType,

        organizationName:
          dto.organizationName,

        legalName:
          dto.legalName,

        phone: dto.phone,

        website: dto.website,

        nik: dto.nik,

        ktpImageUrl:
          dto.ktpImageUrl,

        selfieImageUrl:
          dto.selfieImageUrl,

        nib: dto.nib,

        npwp: dto.npwp,

        officeAddress:
          dto.officeAddress,

        legalDocumentUrl:
          dto.legalDocumentUrl,

        status:
          OrganizerStatus.PENDING,

        trustScore: 0,
      });

    await this.organizerRepository.save(
      application,
    );

    return {
      success: true,
      status:
        OrganizerStatus.PENDING,
      applicationId:
        application.id,
    };
  }
  async getMyApplication(
  userId: string,
) {
  return this.organizerRepository.findOne({
    where: { userId },
  });
}
async approve(
  applicationId: string,
) {
  const application =
    await this.organizerRepository.findOne({
      where: {
        id: applicationId,
      },
    });

  if (!application) {
    return {
      success: false,
      message:
        'Application not found',
    };
  }

  application.status =
    OrganizerStatus.APPROVED;

  await this.organizerRepository.save(
    application,
  );

  return {
    success: true,
    status:
      OrganizerStatus.APPROVED,
  };
}

async reject(
  applicationId: string,
) {
  const application =
    await this.organizerRepository.findOne({
      where: {
        id: applicationId,
      },
    });

  if (!application) {
    return {
      success: false,
      message:
        'Application not found',
    };
  }

  application.status =
    OrganizerStatus.REJECTED;

  await this.organizerRepository.save(
    application,
  );

  return {
    success: true,
    status:
      OrganizerStatus.REJECTED,
  };
}
}
