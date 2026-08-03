import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';
import { PaginationQueryDto } from '../common/dto/pagination.dto';
import { Public } from '../common/decorators/public.decorator';
import { CommentsService } from './comments.service';
import { CreateCommentDto, UpdateCommentDto } from './dto/comment.dto';

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
  constructor(private commentsService: CommentsService) {}

  @Public()
  @Get('blog/:blogId')
  @ApiOperation({ summary: 'List top-level comments (with replies) for a blog post' })
  findByBlog(@Param('blogId') blogId: string, @Query() query: PaginationQueryDto) {
    return this.commentsService.findByBlog(blogId, query);
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add a comment or reply' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateCommentDto) {
    return this.commentsService.create(userId, dto);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Edit your comment' })
  update(@Param('id') id: string, @CurrentUser() user: AuthUser, @Body() dto: UpdateCommentDto) {
    return this.commentsService.update(id, user.id, user.role as any, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete your comment (or any comment, if admin)' })
  remove(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.commentsService.remove(id, user.id, user.role as any);
  }
}
