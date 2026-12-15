import { CanActivate, ExecutionContext } from '@nestjs/common';

export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    // Get the request from the context
    const request = context.switchToHttp().getRequest();

    // If the incoming request hss the userId property, it means the user is already logged in and we will return
    // this id
    // The id is a truthy(activate)
    // if the user is not logged in, we will null, a falsey(deactivate)
    return request.session.userId;
  }
}
