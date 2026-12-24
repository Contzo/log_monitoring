var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from "@nestjs/common";
import { SshService } from "../ssh/ssh.service.js";
import { assertSuccess } from "../ssh/exec-result.js";
export const MAX_BYTES_PER_POLL = 65536;
let RemoteLogReaderService = class RemoteLogReaderService {
    sshService;
    constructor(sshService) {
        this.sshService = sshService;
    }
    async getRemoteLogStat(logFile) {
        const sshConfig = this.getSshConfigFromLogFile(logFile);
        const quotedArgs = this.quoteArg(logFile.logPath);
        const result = assertSuccess(await this.sshService.execute(logFile.serverId, sshConfig, `stat -c '%i %s' -- ${quotedArgs}`));
        const [inode, size] = result.trim().split(" ");
        if (!inode || !Number.isInteger(parseInt(size)))
            throw new Error(`File ${logFile.logPath} inode or size not valid`);
        return {
            inode,
            size: parseInt(size),
        };
    }
    async getRemoteBytes(logFile, from) {
        const sshConfig = this.getSshConfigFromLogFile(logFile);
        const quotedLogPath = this.quoteArg(logFile.logPath);
        const result = await this.sshService.execute(logFile.serverId, sshConfig, `tail -c +${from + 1} -- ${quotedLogPath} | head -c ${MAX_BYTES_PER_POLL}`);
        assertSuccess(result);
        return result.stdout;
    }
    getSshConfigFromLogFile(logFile) {
        return {
            username: logFile.server.sshUser,
            port: logFile.server.sshPort,
            host: logFile.server.serverIp,
        };
    }
    quoteArg(arg) {
        const escaped = [...arg].map((char) => (char === "'" ? "'\\''" : char)).join("");
        return `'${escaped}'`;
    }
};
RemoteLogReaderService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [SshService])
], RemoteLogReaderService);
export { RemoteLogReaderService };
//# sourceMappingURL=RemoteLogReader.service.js.map