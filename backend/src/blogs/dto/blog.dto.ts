import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';
import { BlogStatus } from '@prisma/client';
import { PaginationQueryDto } from '../../common/dto/pagination.dto';

export class CreateBlogDto {
  @ApiProperty({ example: 'Why We Rewrote Our Queue System From Scratch' })
  @IsString()
  @MinLength(5)
  @MaxLength(180)
  title: string;

  @ApiPropertyOptional({ maxLength: 300 })
  @IsOptional()
  @IsString()
  @MaxLength(300)
  excerpt?: string;

  @ApiProperty({ minLength: 40 })
  @IsString()
  @MinLength(40)
  content: string;

  @ApiPropertyOptional({ example: "https://res.cloudinary.com/demo/image.jpg" })
  @IsOptional()
  @IsUrl({ require_host: false })
  coverImage?: string;

  @ApiPropertyOptional({ enum: BlogStatus, default: BlogStatus.DRAFT })
  @IsOptional()
  @IsEnum(BlogStatus)
  status?: BlogStatus;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiPropertyOptional({ type: [String], example: ['backend', 'architecture'] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(8)
  @IsString({ each: true })
  tags?: string[];
}

export class UpdateBlogDto extends PartialType(CreateBlogDto) {}

export class QueryBlogsDto extends PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Full-text search across title, excerpt, and content' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  tag?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  authorId?: string;

  @ApiPropertyOptional({ enum: BlogStatus })
  @IsOptional()
  @IsEnum(BlogStatus)
  status?: BlogStatus;

  @ApiPropertyOptional({ enum: ['recent', 'popular', 'discussed', 'reading'], default: 'recent' })
  @IsOptional()
  @IsEnum(['recent', 'popular', 'discussed', 'reading'])
  sort?: 'recent' | 'popular' | 'discussed' | 'reading';
}
