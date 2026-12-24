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
import { Controller, Patch, Param, Delete, ParseIntPipe, UseGuards } from "@nestjs/common";
import { PollManageService } from "./poll-manage.service.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { LogFileDTO } from "../log_file/dtos/log-file.dto.js";
import { AdminGuard } from "../guards/admin.guard.js";
let PollController = class PollController {
    pollManagerService;
    constructor(pollManagerService) {
        this.pollManagerService = pollManagerService;
    }
    enableLogFileMonitor(id) {
        return this.pollManagerService.enableFileMonitoring(id);
    }
    disableLogFileMonitor(id) {
        return this.pollManagerService.disableFileMonitoring(id);
    }
    deleteFile(id) {
        return this.pollManagerService.deleteLogFile(id);
    }
};
__decorate([
    Patch("/enable/:id"),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PollController.prototype, "enableLogFileMonitor", null);
__decorate([
    Patch("/disable/:id"),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PollController.prototype, "disableLogFileMonitor", null);
__decorate([
    Delete(":id"),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], PollController.prototype, "deleteFile", null);
PollController = __decorate([
    UseGuards(AdminGuard),
    Serialize(LogFileDTO),
    Controller("log-file"),
    __metadata("design:paramtypes", [PollManageService])
], PollController);
export { PollController };
//# sourceMappingURL=poll.controller.js.map