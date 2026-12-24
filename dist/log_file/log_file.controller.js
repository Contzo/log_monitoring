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
import { Controller, Post, Body, Get, ParseIntPipe, Param, UseGuards } from "@nestjs/common";
import { LogFileService } from "./log_file.service.js";
import { CreateLogFileDto } from "./dtos/create-log-file.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { LogFileDTO } from "./dtos/log-file.dto.js";
import { AdminGuard } from "../guards/admin.guard.js";
let LogFileController = class LogFileController {
    logFileService;
    constructor(logFileService) {
        this.logFileService = logFileService;
    }
    async create(newLogFile) {
        return this.logFileService.create(newLogFile);
    }
    getFiles() {
        return this.logFileService.findFiles();
    }
    getFile(id) {
        return this.logFileService.findOne(id);
    }
};
__decorate([
    Post(),
    UseGuards(AdminGuard),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateLogFileDto]),
    __metadata("design:returntype", Promise)
], LogFileController.prototype, "create", null);
__decorate([
    Get(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LogFileController.prototype, "getFiles", null);
__decorate([
    Get(":id"),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], LogFileController.prototype, "getFile", null);
LogFileController = __decorate([
    Controller("log-file"),
    Serialize(LogFileDTO),
    __metadata("design:paramtypes", [LogFileService])
], LogFileController);
export { LogFileController };
//# sourceMappingURL=log_file.controller.js.map