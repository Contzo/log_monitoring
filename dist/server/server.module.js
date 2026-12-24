var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from "@nestjs/common";
import { ServerController } from "./server.controller.js";
import { ServerService } from "./server.service.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Server } from "./server.entity.js";
import { SshModule } from "../ssh/ssh.module.js";
import { Message } from "../messages/message.entity.js";
let ServerModule = class ServerModule {
};
ServerModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([Server, Message]), SshModule],
        controllers: [ServerController],
        providers: [ServerService],
        exports: [ServerService],
    })
], ServerModule);
export { ServerModule };
//# sourceMappingURL=server.module.js.map