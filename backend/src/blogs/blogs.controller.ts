import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';
import { BlogsService } from './blogs.service';
import { CreateBlogDto, QueryBlogsDto, UpdateBlogDto } from './dto/blog.dto';

@ApiTags('blogs')
@Controller('blogs')
export class BlogsController {
  constructor(private blogsService: BlogsService) {}

  @Public()
  @UseGuards(OptionalJwtAuthGuard)
  @Get()
  @ApiOperation({ summary: 'List blogs with search, filtering, sorting, and pagination' })
  findAll(@Query() query: QueryBlogsDto, @CurrentUser() user?: AuthUser) {
    return this.blogsService.findAll(query, user?.id);
  }

  @Public()
  @UseGuards(OptionalJwtAuthGuard)
  @Get(':id')
  @ApiOperation({ summary: 'Get a single blog by id or slug' })
  findOne(@Param('id') id: string, @CurrentUser() user?: AuthUser) {
    return this.blogsService.findOne(id, user?.id);
  }

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a blog post (draft or published)' })
  create(@CurrentUser('id') userId: string, @Body() dto: CreateBlogDto) {
    return this.blogsService.create(userId, dto);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a blog post (author or admin only)' })
  update(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: UpdateBlogDto,
  ) {
    return this.blogsService.update(id, user.id, user.role as any, dto);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete a blog post (author or admin only)' })
  remove(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.blogsService.remove(id, user.id, user.role as any);
  }
}
