import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  /** Utility for tests / scripts to wipe all tables in dependency-safe order. */
  async cleanDatabase() {
    if (process.env.NODE_ENV === 'production') return;
    await this.$transaction([
      this.like.deleteMany(),
      this.bookmark.deleteMany(),
      this.comment.deleteMany(),
      this.blogTag.deleteMany(),
      this.blog.deleteMany(),
      this.tag.deleteMany(),
      this.category.deleteMany(),
      this.refreshToken.deleteMany(),
      this.user.deleteMany(),
    ]);
  }
}
