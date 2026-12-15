import { CanActivate, ExecutionContext } from '@nestjs/common';

export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();

    // We have a global intercaptor that will attach the current user to every request, this interceptor runs
    // before the guard
    if (!request.currentUser) {
      // if there is not user return false and deny access
      return false;
    }
    return request.currentUser.admin; // if admin return true if not return false  // if admin   // if admin   // if admin
  }
}
