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
import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./user.entity.js";
import { generateHashedPassword } from "../common/generatePassword.js";
let UsersService = class UsersService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    create(username, password) {
        const user = this.repository.create({ username, password });
        return this.repository.save(user);
    }
    findOne(id) {
        return this.repository.findOne({ where: { id } });
    }
    find(username) {
        return this.repository.find({ where: { username } });
    }
    async update(id, attrs) {
        const user = await this.repository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException("User not found");
        }
        if (attrs.username) {
            const [existing] = await this.find(attrs.username);
            if (existing && existing.id !== id) {
                throw new BadRequestException("Username already in use");
            }
        }
        if (attrs.password) {
            attrs.password = await generateHashedPassword(attrs.password);
        }
        Object.assign(user, attrs);
        return this.repository.save(user);
    }
    async remove(id) {
        const user = await this.repository.findOne({ where: { id } });
        if (!user) {
            throw new NotFoundException("User not found");
        }
        await this.repository.remove(user);
    }
};
UsersService = __decorate([
    Injectable(),
    __param(0, InjectRepository(User)),
    __metadata("design:paramtypes", [Repository])
], UsersService);
export { UsersService };
//# sourceMappingURL=users.service.js.map