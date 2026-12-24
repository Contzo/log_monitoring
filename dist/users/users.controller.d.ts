import { CreateUserDto } from "./dtos/create-user.dto.js";
import { UsersService } from "./users.service.js";
import { UpdateUserDto } from "./dtos/update-user.dto.js";
import { AuthService } from "./auth.service.js";
import { User } from "./user.entity.js";
import { type Request } from "express";
import { GetUserDto } from "./dtos/get-user.dto.js";
export declare class UsersController {
    private readonly usersService;
    private authService;
    constructor(usersService: UsersService, authService: AuthService);
    createUser(body: CreateUserDto): Promise<User>;
    login(body: CreateUserDto, session: any): Promise<User>;
    whoAmI(user: User): User;
    signOut(request: Request): void;
    findOne(id: number): Promise<User>;
    findAllUsers(queryObject: GetUserDto): Promise<[] | User[]>;
    removeUser(id: number): Promise<void>;
    updateUser(id: number, user: UpdateUserDto): Promise<User>;
}
