import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProfileDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: dto.userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const existing = await this.prisma.profile.findUnique({
      where: { userId: dto.userId },
    });

    if (existing) {
      throw new ConflictException('User already has a profile');
    }

    return this.prisma.profile.create({
      data: {
        userId: dto.userId,
        fullName: dto.fullName,
        birthDate: dto.birthDate ? new Date(dto.birthDate) : null,
        avatarUrl: dto.avatarUrl,
      },
    });
  }

  async findOne(id: number) {
    const profile = await this.prisma.profile.findUnique({ where: { id } });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return profile;
  }

  async update(id: number, dto: UpdateProfileDto) {
    const profile = await this.prisma.profile.findUnique({ where: { id } });

    if (!profile) {
      throw new NotFoundException('Profile not found');
    }

    return this.prisma.profile.update({
      where: { id },
      data: {
        fullName: dto.fullName ?? profile.fullName,
        birthDate: dto.birthDate ? new Date(dto.birthDate) : profile.birthDate,
        avatarUrl: dto.avatarUrl ?? profile.avatarUrl,
      },
    });
  }
}
