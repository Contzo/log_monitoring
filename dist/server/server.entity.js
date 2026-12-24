var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany, } from "typeorm";
import { LogFile } from "../log_file/log_file.entity.js";
let Server = class Server {
    id;
    serverName;
    serverIp;
    sshUser;
    sshPort;
    lastSuccessAt;
    lastErrorAt;
    lastError;
    createdAt;
    updatedAt;
    files;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], Server.prototype, "id", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], Server.prototype, "serverName", void 0);
__decorate([
    Column({ unique: true }),
    __metadata("design:type", String)
], Server.prototype, "serverIp", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], Server.prototype, "sshUser", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], Server.prototype, "sshPort", void 0);
__decorate([
    Column({ type: "timestamptz", nullable: true }),
    __metadata("design:type", Object)
], Server.prototype, "lastSuccessAt", void 0);
__decorate([
    Column({ type: "timestamptz", nullable: true }),
    __metadata("design:type", Object)
], Server.prototype, "lastErrorAt", void 0);
__decorate([
    Column({ type: String, nullable: true }),
    __metadata("design:type", Object)
], Server.prototype, "lastError", void 0);
__decorate([
    CreateDateColumn({ type: "timestamptz" }),
    __metadata("design:type", Date)
], Server.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn({ type: "timestamptz" }),
    __metadata("design:type", Date)
], Server.prototype, "updatedAt", void 0);
__decorate([
    OneToMany(() => LogFile, (logFile) => logFile.server),
    __metadata("design:type", Object)
], Server.prototype, "files", void 0);
Server = __decorate([
    Entity()
], Server);
export { Server };
//# sourceMappingURL=server.entity.js.map