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
var ServerService_1;
import { ConflictException, Injectable, NotFoundException, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Server } from "./server.entity.js";
import { handleDbError } from "../common/db-errors.js";
import { SshService } from "../ssh/ssh.service.js";
import { stdoutText, stderrText } from "../ssh/exec-result.js";
import { Message } from "../messages/message.entity.js";
import { logError } from "../common/errorHandlers.js";
let ServerService = ServerService_1 = class ServerService {
    serverRepository;
    sshService;
    messageRepository;
    serverLogger = new Logger(ServerService_1.name);
    constructor(serverRepository, sshService, messageRepository) {
        this.serverRepository = serverRepository;
        this.sshService = sshService;
        this.messageRepository = messageRepository;
    }
    async create(newServer) {
        const enitty = this.serverRepository.create(newServer);
        try {
            return await this.serverRepository.save(enitty);
        }
        catch (e) {
            handleDbError(e, "Server already monitored");
        }
    }
    findServers() {
        return this.serverRepository.find();
    }
    async findOne(id) {
        const server = await this.serverRepository.findOne({ where: { id } });
        if (!server)
            throw new NotFoundException(`Server with id: ${id} not found`);
        return server;
    }
    async update(id, attrs) {
        const server = await this.findOne(id);
        const connectionChanged = (attrs.serverIp !== undefined && attrs.serverIp !== server.serverIp) ||
            (attrs.sshPort !== undefined && attrs.sshPort !== server.sshPort) ||
            (attrs.sshUser !== undefined && attrs.sshUser !== server.sshUser);
        Object.assign(server, attrs);
        try {
            const saved = await this.serverRepository.save(server);
            if (connectionChanged)
                await this.sshService.closeConnection(id);
            return saved;
        }
        catch (error) {
            handleDbError(error, `Server with the given attributes already monitored`);
        }
    }
    async delete(id) {
        const server = await this.findOne(id);
        const hasMessages = await this.messageRepository.exists({
            where: { logFile: { serverId: id } },
        });
        if (hasMessages) {
            throw new ConflictException(`Server ${id} has stored messages. Disable its log files instead of deleting it.`);
        }
        await this.serverRepository.remove(server);
        await this.sshService.closeConnection(id);
    }
    async testConnection(id) {
        const server = await this.findOne(id);
        const config = {
            host: server.serverIp,
            port: server.sshPort,
            username: server.sshUser,
        };
        try {
            const result = await this.sshService.execute(server.id, config, "uptime");
            return {
                ok: result.code === 0,
                output: result.code === 0 ? stdoutText(result) : stderrText(result),
            };
        }
        catch (error) {
            logError(error, this.serverLogger);
            return {
                ok: false,
                output: error instanceof Error ? error.message : "Unknown error",
            };
        }
    }
};
ServerService = ServerService_1 = __decorate([
    Injectable(),
    __param(0, InjectRepository(Server)),
    __param(2, InjectRepository(Message)),
    __metadata("design:paramtypes", [Repository,
        SshService,
        Repository])
], ServerService);
export { ServerService };
//# sourceMappingURL=server.service.js.map