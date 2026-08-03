import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Engineering' })
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: string;

  @ApiPropertyOptional({ example: 'Architecture, backend systems, and the tradeoffs behind them.' })
  @IsOptional()
  @IsString()
  @MaxLength(280)
  description?: string;
}

export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {}
