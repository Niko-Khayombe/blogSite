import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findByUsername(username: string) {
    const user = await this.prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        username: true,
        name: true,
        avatar: true,
        bio: true,
        website: true,
        twitter: true,
        github: true,
        createdAt: true,
        _count: { select: { blogs: true } },
      },
    });
    if (!user) throw new NotFoundException('User not found.');
    return user;
  }

  findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }
}
