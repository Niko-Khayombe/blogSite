import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '../common/decorators/public.decorator';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Public()
  @Get(':username')
  @ApiOperation({ summary: 'Get a public author profile by username' })
  findByUsername(@Param('username') username: string) {
    return this.usersService.findByUsername(username);
  }
}
