import { NestMiddleware } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
import { UsersService } from "../users.service.js";
import { User } from "../user.entity.js";
declare global {
    namespace Express {
        interface Request {
            currentUser: User | null;
        }
    }
}
export declare class CurrentUserMiddleware implements NestMiddleware {
    private usersService;
    constructor(usersService: UsersService);
    use(req: Request, _res: Response, next: NextFunction): Promise<void>;
}
