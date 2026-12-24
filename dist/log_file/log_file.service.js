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
import { Injectable, NotFoundException } from "@nestjs/common";
import { LogFile } from "./log_file.entity.js";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { ServerService } from "../server/server.service.js";
import { handleDbError } from "../common/db-errors.js";
let LogFileService = class LogFileService {
    logFileRepository;
    serverService;
    constructor(logFileRepository, serverService) {
        this.logFileRepository = logFileRepository;
        this.serverService = serverService;
    }
    async create(newLogFile) {
        const { serverId, ...fields } = newLogFile;
        const relatedServer = await this.serverService.findOne(serverId);
        const entity = this.logFileRepository.create(fields);
        entity.server = relatedServer;
        try {
            const newLogFile = await this.logFileRepository.save(entity);
            return newLogFile;
        }
        catch (error) {
            handleDbError(error, `File ${fields.logPath} already monitored on server ${relatedServer.serverName}`);
        }
    }
    async findOne(id) {
        const logFile = await this.logFileRepository.findOne({
            where: { id },
            relations: { server: true },
        });
        if (logFile === null)
            throw new NotFoundException("Log file not found");
        return logFile;
    }
    findFiles() {
        return this.logFileRepository.find();
    }
    enableFileMonitoring(id) {
        return this.setEnabled(id, true);
    }
    disableFileMonitoring(id) {
        return this.setEnabled(id, false);
    }
    async finddAllEnabledLogFiles() {
        return await this.logFileRepository.find({
            where: { isEnabled: true },
        });
    }
    async updateSuccess(id, manager) {
        const result = await this.repository(manager).update(id, {
            lastSuccessAt: new Date(),
            lastError: null,
        });
        if (result.affected === 0)
            throw new NotFoundException(`Log file ${id} not found`);
    }
    async updateError(id, error, manager) {
        const result = await this.repository(manager).update(id, {
            lastErrorAt: new Date(),
            lastError: error,
        });
        if (result.affected === 0)
            throw new NotFoundException(`Log file ${id} not found`);
    }
    async findOneWithServer(id) {
        const logFile = await this.logFileRepository.findOne({
            where: { id },
            relations: { server: true },
        });
        if (!logFile)
            throw new NotFoundException(`File with ${id} not found`);
        return logFile;
    }
    async removeLogFile(id) {
        const logFile = await this.findOne(id);
        return this.logFileRepository.remove(logFile);
    }
    async saveCursor(id, cursor, manager) {
        const { inode, byteOffset, generation } = cursor;
        const result = await this.repository(manager).update({ id }, { inode, byteOffset, generation });
        if (result.affected === 0) {
            throw new Error(`Cannot save cursor: log file ${id} not found`);
        }
    }
    repository(manager) {
        return manager ? manager.getRepository(LogFile) : this.logFileRepository;
    }
    async setEnabled(id, isEnabled) {
        const result = await this.logFileRepository.update(id, { isEnabled });
        if (result.affected === 0)
            throw new NotFoundException("The file you want to enable is not existing");
        return this.findOne(id);
    }
};
LogFileService = __decorate([
    Injectable(),
    __param(0, InjectRepository(LogFile)),
    __metadata("design:paramtypes", [Repository,
        ServerService])
], LogFileService);
export { LogFileService };
//# sourceMappingURL=log_file.service.js.map