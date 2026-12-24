export class AdminGuard {
    canActivate(context) {
        const request = context.switchToHttp().getRequest();
        if (!request.currentUser) {
            return false;
        }
        return request.currentUser.admin;
    }
}
//# sourceMappingURL=admin.guard.js.map