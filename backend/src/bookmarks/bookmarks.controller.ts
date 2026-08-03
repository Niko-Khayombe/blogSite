import { Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { PaginationQueryDto } from '../common/dto/pagination.dto';
import { BookmarksService } from './bookmarks.service';

@ApiTags('bookmarks')
@ApiBearerAuth()
@Controller('bookmarks')
export class BookmarksController {
  constructor(private bookmarksService: BookmarksService) {}

  @Get()
  @ApiOperation({ summary: "List the current user's bookmarked posts" })
  findAll(@CurrentUser('id') userId: string, @Query() query: PaginationQueryDto) {
    return this.bookmarksService.findAll(userId, query);
  }

  @Post(':blogId')
  @ApiOperation({ summary: 'Bookmark a blog post' })
  add(@CurrentUser('id') userId: string, @Param('blogId') blogId: string) {
    return this.bookmarksService.add(userId, blogId);
  }

  @Delete(':blogId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove a bookmark' })
  remove(@CurrentUser('id') userId: string, @Param('blogId') blogId: string) {
    return this.bookmarksService.remove(userId, blogId);
  }
}
