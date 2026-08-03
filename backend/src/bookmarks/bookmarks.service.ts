import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { paginate, PaginationQueryDto } from '../common/dto/pagination.dto';

const CARD_INCLUDE = {
  author: { select: { id: true, username: true, name: true, avatar: true } },
  category: true,
  tags: { include: { tag: true } },
  _count: { select: { likes: true, comments: true } },
};

@Injectable()
export class BookmarksService {
  constructor(private prisma: PrismaService) {}

  async findAll(userId: string, query: PaginationQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const [total, bookmarks] = await this.prisma.$transaction([
      this.prisma.bookmark.count({ where: { userId } }),
      this.prisma.bookmark.findMany({
        where: { userId },
        include: { blog: { include: CARD_INCLUDE } },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return paginate(
      bookmarks.map((b) => ({ ...b.blog, bookmarkedAt: b.createdAt })),
      total,
      page,
      limit,
    );
  }

  async add(userId: string, blogId: string) {
    const blog = await this.prisma.blog.findUnique({ where: { id: blogId } });
    if (!blog) throw new NotFoundException('Blog post not found.');

    await this.prisma.bookmark.upsert({
      where: { userId_blogId: { userId, blogId } },
      update: {},
      create: { userId, blogId },
    });
    return { bookmarked: true };
  }

  async remove(userId: string, blogId: string) {
    await this.prisma.bookmark.deleteMany({ where: { userId, blogId } });
    return { bookmarked: false };
  }
}
