import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LikesService {
  constructor(private prisma: PrismaService) {}

  async like(userId: string, blogId: string) {
    const blog = await this.prisma.blog.findUnique({ where: { id: blogId } });
    if (!blog) throw new NotFoundException('Blog post not found.');

    await this.prisma.like.upsert({
      where: { userId_blogId: { userId, blogId } },
      update: {},
      create: { userId, blogId },
    });

    const count = await this.prisma.like.count({ where: { blogId } });
    return { liked: true, likeCount: count };
  }

  async unlike(userId: string, blogId: string) {
    await this.prisma.like.deleteMany({ where: { userId, blogId } });
    const count = await this.prisma.like.count({ where: { blogId } });
    return { liked: false, likeCount: count };
  }
}
