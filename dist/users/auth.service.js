var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, BadRequestException, UnauthorizedException } from "@nestjs/common";
import { UsersService } from "./users.service.js";
import { scrypt as _scrypt, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { generateHashedPassword } from "../common/generatePassword.js";
const scrypt = promisify(_scrypt);
let AuthService = class AuthService {
    userService;
    constructor(userService) {
        this.userService = userService;
    }
    async signUp(username, password) {
        const users = await this.userService.find(username);
        if (users.length > 0) {
            throw new BadRequestException("Username already in use");
        }
        const result = await generateHashedPassword(password);
        const user = await this.userService.create(username, result);
        return user;
    }
    async signIn(username, password) {
        const [user] = await this.userService.find(username);
        if (!user) {
            throw new UnauthorizedException("Unauthorized access");
        }
        const [salt, storedHash] = user.password.split(".");
        const hash = (await scrypt(password, salt, 32));
        const storedHashBuffer = Buffer.from(storedHash, "hex");
        if (hash.length !== storedHashBuffer.length || !timingSafeEqual(hash, storedHashBuffer)) {
            throw new UnauthorizedException("Unauthorized access");
        }
        return user;
    }
};
AuthService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [UsersService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map