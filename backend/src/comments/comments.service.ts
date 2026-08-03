import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Role } from '@prisma/client';
import { paginate } from '../common/dto/pagination.dto';
import { PaginationQueryDto } from '../common/dto/pagination.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto';

const AUTHOR_SELECT = { select: { id: true, username: true, name: true, avatar: true } };

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async findByBlog(blogId: string, query: PaginationQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;

    const blog = await this.prisma.blog.findUnique({ where: { id: blogId } });
    if (!blog) throw new NotFoundException('Blog post not found.');

    const where = { blogId, parentId: null };
    const [total, comments] = await this.prisma.$transaction([
      this.prisma.comment.count({ where }),
      this.prisma.comment.findMany({
        where,
        include: {
          author: AUTHOR_SELECT,
          replies: { include: { author: AUTHOR_SELECT }, orderBy: { createdAt: 'asc' } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return paginate(comments, total, page, limit);
  }

  async create(authorId: string, dto: CreateCommentDto) {
    const blog = await this.prisma.blog.findUnique({ where: { id: dto.blogId } });
    if (!blog) throw new NotFoundException('Blog post not found.');

    if (dto.parentId) {
      const parent = await this.prisma.comment.findUnique({ where: { id: dto.parentId } });
      if (!parent || parent.blogId !== dto.blogId) {
        throw new NotFoundException('Parent comment not found on this post.');
      }
    }

    return this.prisma.comment.create({
      data: { body: dto.body, blogId: dto.blogId, authorId, parentId: dto.parentId },
      include: { author: AUTHOR_SELECT },
    });
  }

  async update(id: string, userId: string, role: Role, dto: UpdateCommentDto) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException('Comment not found.');
    this.assertOwnerOrAdmin(comment.authorId, userId, role);
    return this.prisma.comment.update({
      where: { id },
      data: { body: dto.body },
      include: { author: AUTHOR_SELECT },
    });
  }

  async remove(id: string, userId: string, role: Role) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException('Comment not found.');
    this.assertOwnerOrAdmin(comment.authorId, userId, role);
    await this.prisma.comment.delete({ where: { id } });
    return { message: 'Comment deleted.' };
  }

  private assertOwnerOrAdmin(authorId: string, userId: string, role: Role) {
    if (authorId !== userId && role !== Role.ADMIN) {
      throw new ForbiddenException('You can only modify your own comments.');
    }
  }
}
