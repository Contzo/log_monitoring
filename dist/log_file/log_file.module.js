var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from "@nestjs/common";
import { LogFileService } from "./log_file.service.js";
import { LogFile } from "./log_file.entity.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { LogFileController } from "./log_file.controller.js";
import { ServerModule } from "../server/server.module.js";
let LogFileModule = class LogFileModule {
};
LogFileModule = __decorate([
    Module({
        imports: [TypeOrmModule.forFeature([LogFile]), ServerModule],
        providers: [LogFileService],
        exports: [LogFileService],
        controllers: [LogFileController],
    })
], LogFileModule);
export { LogFileModule };
//# sourceMappingURL=log_file.module.js.map