import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { BlogStatus, Prisma, Role } from '@prisma/client';
import slugify from 'slugify';
import { paginate } from '../common/dto/pagination.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlogDto, QueryBlogsDto, UpdateBlogDto } from './dto/blog.dto';

const AUTHOR_SELECT = {
  select: { id: true, username: true, name: true, avatar: true, bio: true },
};

const CARD_INCLUDE = {
  author: AUTHOR_SELECT,
  category: true,
  tags: { include: { tag: true } },
  _count: { select: { likes: true, comments: true, bookmarks: true } },
};

@Injectable()
export class BlogsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: QueryBlogsDto, viewerId?: string) {
    const page = query.page || 1;
    const limit = query.limit || 10;

    const where: Prisma.BlogWhereInput = {
      status: query.status || BlogStatus.PUBLISHED,
      ...(query.categoryId ? { categoryId: query.categoryId } : {}),
      ...(query.authorId ? { authorId: query.authorId } : {}),
      ...(query.tag ? { tags: { some: { tag: { slug: query.tag } } } } : {}),
      ...(query.search
        ? {
            OR: [
              { title: { contains: query.search, mode: 'insensitive' } },
              { excerpt: { contains: query.search, mode: 'insensitive' } },
              { content: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = this.resolveSort(query.sort);

    const [total, blogs] = await this.prisma.$transaction([
      this.prisma.blog.count({ where }),
      this.prisma.blog.findMany({
        where,
        include: CARD_INCLUDE,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    const data = await this.attachViewerFlags(blogs, viewerId);
    return paginate(data, total, page, limit);
  }

  async findOne(idOrSlug: string, viewerId?: string) {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
    const blog = await this.prisma.blog.findUnique({
      where: isUuid ? { id: idOrSlug } : { slug: idOrSlug },
      include: CARD_INCLUDE,
    });
    if (!blog) throw new NotFoundException('Blog post not found.');

    // Fire-and-forget view count increment; failure shouldn't break the read.
    this.prisma.blog.update({ where: { id: blog.id }, data: { viewCount: { increment: 1 } } }).catch(() => undefined);

    const [withFlags] = await this.attachViewerFlags([blog], viewerId);
    return withFlags;
  }

  async create(authorId: string, dto: CreateBlogDto) {
    const slug = await this.uniqueSlug(dto.title);
    const readingTime = Math.max(1, Math.round(dto.content.split(/\s+/).length / 200));
    const status = dto.status || BlogStatus.DRAFT;

    return this.prisma.blog.create({
      data: {
        title: dto.title,
        slug,
        excerpt: dto.excerpt,
        content: dto.content,
        coverImage: dto.coverImage,
        status,
        readingTime,
        publishedAt: status === BlogStatus.PUBLISHED ? new Date() : null,
        authorId,
        categoryId: dto.categoryId,
        tags: dto.tags?.length ? { create: await this.resolveTagConnections(dto.tags) } : undefined,
      },
      include: CARD_INCLUDE,
    });
  }

  async update(id: string, userId: string, role: Role, dto: UpdateBlogDto) {
    const existing = await this.prisma.blog.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Blog post not found.');
    this.assertOwnerOrAdmin(existing.authorId, userId, role);

    const data: Prisma.BlogUpdateInput = {
      ...(dto.title ? { title: dto.title, slug: await this.uniqueSlug(dto.title, id) } : {}),
      excerpt: dto.excerpt,
      content: dto.content,
      coverImage: dto.coverImage,
      category: dto.categoryId ? { connect: { id: dto.categoryId } } : undefined,
    };

    if (dto.content) {
      data.readingTime = Math.max(1, Math.round(dto.content.split(/\s+/).length / 200));
    }

    if (dto.status && dto.status !== existing.status) {
      data.status = dto.status;
      if (dto.status === BlogStatus.PUBLISHED && !existing.publishedAt) {
        data.publishedAt = new Date();
      }
    }

    if (dto.tags) {
      await this.prisma.blogTag.deleteMany({ where: { blogId: id } });
      data.tags = { create: await this.resolveTagConnections(dto.tags) };
    }

    return this.prisma.blog.update({ where: { id }, data, include: CARD_INCLUDE });
  }

  async remove(id: string, userId: string, role: Role) {
    const existing = await this.prisma.blog.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Blog post not found.');
    this.assertOwnerOrAdmin(existing.authorId, userId, role);
    await this.prisma.blog.delete({ where: { id } });
    return { message: 'Blog post deleted.' };
  }

  // --- helpers ---

  private assertOwnerOrAdmin(authorId: string, userId: string, role: Role) {
    if (authorId !== userId && role !== Role.ADMIN) {
      throw new ForbiddenException('You can only modify your own posts.');
    }
  }

  private resolveSort(sort?: string): Prisma.BlogOrderByWithRelationInput {
    switch (sort) {
      case 'popular':
        return { likes: { _count: 'desc' } };
      case 'discussed':
        return { comments: { _count: 'desc' } };
      case 'reading':
        return { readingTime: 'asc' };
      default:
        return { publishedAt: 'desc' };
    }
  }

  private async uniqueSlug(title: string, excludeId?: string): Promise<string> {
    const base = slugify(title, { lower: true, strict: true });
    let slug = base;
    let i = 1;
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const existing = await this.prisma.blog.findUnique({ where: { slug } });
      if (!existing || existing.id === excludeId) return slug;
      slug = `${base}-${++i}`;
    }
  }

  private async resolveTagConnections(names: string[]) {
    const unique = [...new Set(names.map((n) => n.trim().toLowerCase()).filter(Boolean))];
    const tags = await Promise.all(
      unique.map((name) =>
        this.prisma.tag.upsert({
          where: { name },
          update: {},
          create: { name, slug: slugify(name, { lower: true, strict: true }) },
        }),
      ),
    );
    return tags.map((tag) => ({ tagId: tag.id }));
  }

  private async attachViewerFlags(blogs: any[], viewerId?: string) {
    if (!viewerId || blogs.length === 0) {
      return blogs.map((b) => ({ ...b, isLiked: false, isBookmarked: false }));
    }
    const ids = blogs.map((b) => b.id);
    const [likes, bookmarks] = await Promise.all([
      this.prisma.like.findMany({ where: { userId: viewerId, blogId: { in: ids } }, select: { blogId: true } }),
      this.prisma.bookmark.findMany({ where: { userId: viewerId, blogId: { in: ids } }, select: { blogId: true } }),
    ]);
    const likedSet = new Set(likes.map((l) => l.blogId));
    const bookmarkedSet = new Set(bookmarks.map((b) => b.blogId));
    return blogs.map((b) => ({ ...b, isLiked: likedSet.has(b.id), isBookmarked: bookmarkedSet.has(b.id) }));
  }
}
