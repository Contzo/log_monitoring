var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Post, Body, Get, Param, Query, Delete, Patch, NotFoundException, Session, UseGuards, ParseIntPipe, Req, } from "@nestjs/common";
import { CreateUserDto } from "./dtos/create-user.dto.js";
import { UsersService } from "./users.service.js";
import { UpdateUserDto } from "./dtos/update-user.dto.js";
import { UserDto } from "./dtos/user.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { AuthService } from "./auth.service.js";
import { CurrentUser } from "./decorators/current-user.decorator.js";
import { User } from "./user.entity.js";
import { Public } from "../guards/public.decorator.js";
import { AdminGuard } from "../guards/admin.guard.js";
import { GetUserDto } from "./dtos/get-user.dto.js";
import { Throttle } from "@nestjs/throttler";
let UsersController = class UsersController {
    usersService;
    authService;
    constructor(usersService, authService) {
        this.usersService = usersService;
        this.authService = authService;
    }
    async createUser(body) {
        const user = await this.authService.signUp(body.username, body.password);
        return user;
    }
    async login(body, session) {
        const user = await this.authService.signIn(body.username, body.password);
        session.userId = user.id;
        return user;
    }
    whoAmI(user) {
        return user;
    }
    signOut(request) {
        request.session = null;
    }
    async findOne(id) {
        const user = await this.usersService.findOne(id);
        if (!user) {
            throw new NotFoundException("User not found");
        }
        return user;
    }
    findAllUsers(queryObject) {
        return this.usersService.find(queryObject.username);
    }
    removeUser(id) {
        return this.usersService.remove(id);
    }
    updateUser(id, user) {
        return this.usersService.update(id, user);
    }
};
__decorate([
    Post("signup"),
    UseGuards(AdminGuard),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateUserDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "createUser", null);
__decorate([
    Throttle({ default: { limit: 5, ttl: 60000 } }),
    Post("signin"),
    Public(),
    __param(0, Body()),
    __param(1, Session()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateUserDto, Object]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "login", null);
__decorate([
    Get("whoAmI"),
    __param(0, CurrentUser()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [User]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "whoAmI", null);
__decorate([
    Post("/signout"),
    __param(0, Req()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "signOut", null);
__decorate([
    Get("/:id"),
    UseGuards(AdminGuard),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "findOne", null);
__decorate([
    Get(),
    UseGuards(AdminGuard),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetUserDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findAllUsers", null);
__decorate([
    Delete("/:id"),
    UseGuards(AdminGuard),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "removeUser", null);
__decorate([
    Patch("/:id"),
    UseGuards(AdminGuard),
    __param(0, Param("id", ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateUserDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "updateUser", null);
UsersController = __decorate([
    Controller("auth"),
    Serialize(UserDto),
    __metadata("design:paramtypes", [UsersService,
        AuthService])
], UsersController);
export { UsersController };
//# sourceMappingURL=users.controller.js.map