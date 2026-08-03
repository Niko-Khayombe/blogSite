import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any) {
    // Never throws — an absent or invalid token simply means an anonymous viewer.
    return user || null;
  }

  canActivate(context: ExecutionContext) {
    return super.canActivate(context) as any;
  }
}
