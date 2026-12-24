import { UsersService } from "./users.service.js";
export declare class AuthService {
    private userService;
    constructor(userService: UsersService);
    signUp(username: string, password: string): Promise<import("./user.entity.js").User>;
    signIn(username: string, password: string): Promise<import("./user.entity.js").User>;
}
