var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from "@nestjs/common";
import { PollService } from "./poll.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LogFile } from "../log_file/log_file.entity.js";
import { SshModule } from "../ssh/ssh.module.js";
import { PollController } from "./poll.controller.js";
import { LogFileModule } from "../log_file/log_file.module.js";
import { PollManageService } from "./poll-manage.service.js";
import { RemoteLogReaderService } from "./RemoteLogReader.service.js";
import { MessagesModule } from "../messages/messages.module.js";
let PollModule = class PollModule {
};
PollModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([LogFile]), SshModule, LogFileModule, MessagesModule],
        providers: [PollService, PollManageService, RemoteLogReaderService],
        controllers: [PollController],
    })
], PollModule);
export { PollModule };
//# sourceMappingURL=poll.module.js.map