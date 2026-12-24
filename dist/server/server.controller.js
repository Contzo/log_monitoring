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
import { Controller, Post, Body, Get, Param, Patch, Delete, ParseIntPipe, HttpCode, UseGuards, } from "@nestjs/common";
import { ServerService } from "./server.service.js";
import { CreateServerDTO } from "./dtos/create-server.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { ServerDTO } from "./dtos/server.dto.js";
import { UpdateServerDto } from "./dtos/update-server.dto.js";
import { TestConnectionDto } from "./dtos/test-connection.dto.js";
import { AdminGuard } from "../guards/admin.guard.js";
let ServerController = class ServerController {
    serverService;
    constructor(serverService) {
        this.serverService = serverService;
    }
    addServer(newServer) {
        return this.serverService.create(newServer);
    }
    find() {
        return this.serverService.findServers();
    }
    async findOne(id) {
        return await this.serverService.findOne(id);
    }
    async update(id, attributes) {
        return await this.serverService.update(id, attributes);
    }
    async delete(id) {
        await this.serverService.delete(id);
    }
    async testConnection(id) {
        return await this.serverService.testConnection(id);
    }
};
__decorate([
    Serialize(ServerDTO),
    Post(),
    UseGuards(AdminGuard),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateServerDTO]),
    __metadata("design:returntype", void 0)
], ServerController.prototype, "addServer", null);
__decorate([
    Serialize(ServerDTO),
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ServerController.prototype, "find", null);
__decorate([
    Serialize(ServerDTO),
    Get(":id"),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "findOne", null);
__decorate([
    Serialize(ServerDTO),
    Patch(":id"),
    UseGuards(AdminGuard),
    __param(0, Param("id", ParseIntPipe)),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, UpdateServerDto]),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "update", null);
__decorate([
    Delete(":id"),
    UseGuards(AdminGuard),
    HttpCode(204),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "delete", null);
__decorate([
    Serialize(TestConnectionDto),
    Get("test-connection/:id"),
    UseGuards(AdminGuard),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ServerController.prototype, "testConnection", null);
ServerController = __decorate([
    Controller("server"),
    __metadata("design:paramtypes", [ServerService])
], ServerController);
export { ServerController };
//# sourceMappingURL=server.controller.js.map