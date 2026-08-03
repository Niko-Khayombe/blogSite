import { Controller, Delete, HttpCode, HttpStatus, Param, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { LikesService } from './likes.service';

@ApiTags('likes')
@ApiBearerAuth()
@Controller('likes')
export class LikesController {
  constructor(private likesService: LikesService) {}

  @Post(':blogId')
  @ApiOperation({ summary: 'Like a blog post' })
  like(@CurrentUser('id') userId: string, @Param('blogId') blogId: string) {
    return this.likesService.like(userId, blogId);
  }

  @Delete(':blogId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Unlike a blog post' })
  unlike(@CurrentUser('id') userId: string, @Param('blogId') blogId: string) {
    return this.likesService.unlike(userId, blogId);
  }
}
