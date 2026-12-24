var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, Logger, } from "@nestjs/common";
import { PollService } from "./poll.service.js";
import { LogFileService } from "../log_file/log_file.service.js";
let PollManageService = class PollManageService {
    logFileService;
    pollService;
    logger = new Logger("PollManageService");
    constructor(logFileService, pollService) {
        this.logFileService = logFileService;
        this.pollService = pollService;
    }
    async onApplicationBootstrap() {
        const enabledFiles = await this.logFileService.finddAllEnabledLogFiles();
        enabledFiles.forEach(async (logFile) => await this.pollService.startLoop(logFile.id));
    }
    async beforeApplicationShutdown() {
        this.logger.debug("----------App shutting down: La munca ortodocsilor--------------");
        const running = [...this.pollService.getLops().values()];
        running.forEach((loop) => loop.abortPollCycle.abort());
        await Promise.allSettled(running.map(({ donePollCycle }) => donePollCycle));
    }
    async enableFileMonitoring(id) {
        const logFile = await this.logFileService.enableFileMonitoring(id);
        await this.pollService.startLoop(logFile.id);
        return logFile;
    }
    async disableFileMonitoring(id) {
        const logFile = await this.logFileService.disableFileMonitoring(id);
        await this.pollService.stopLoop(logFile.id);
        return logFile;
    }
    async deleteLogFile(id) {
        await this.pollService.stopLoop(id);
        return this.logFileService.removeLogFile(id);
    }
};
PollManageService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LogFileService,
        PollService])
], PollManageService);
export { PollManageService };
//# sourceMappingURL=poll-manage.service.js.map