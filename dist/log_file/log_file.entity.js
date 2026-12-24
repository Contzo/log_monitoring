var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, OneToMany, } from "typeorm";
import { Server } from "../server/server.entity.js";
import { bigintToNumber } from "../common/transformers.js";
import { Message } from "../messages/message.entity.js";
let LogFile = class LogFile {
    id;
    logPath;
    isEnabled;
    inode;
    byteOffset;
    generation;
    createdAt;
    updatedAt;
    lastSuccessAt;
    lastErrorAt;
    lastError;
    serverId;
    server;
    messages;
};
__decorate([
    PrimaryGeneratedColumn(),
    __metadata("design:type", Number)
], LogFile.prototype, "id", void 0);
__decorate([
    Column(),
    __metadata("design:type", String)
], LogFile.prototype, "logPath", void 0);
__decorate([
    Column({ default: false }),
    __metadata("design:type", Boolean)
], LogFile.prototype, "isEnabled", void 0);
__decorate([
    Column({ type: String, nullable: true }),
    __metadata("design:type", Object)
], LogFile.prototype, "inode", void 0);
__decorate([
    Column({ type: "bigint", default: 0, transformer: bigintToNumber }),
    __metadata("design:type", Number)
], LogFile.prototype, "byteOffset", void 0);
__decorate([
    Column({ type: "bigint", default: 0, transformer: bigintToNumber }),
    __metadata("design:type", Number)
], LogFile.prototype, "generation", void 0);
__decorate([
    CreateDateColumn({ type: "timestamptz" }),
    __metadata("design:type", Date)
], LogFile.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn({ type: "timestamptz" }),
    __metadata("design:type", Date)
], LogFile.prototype, "updatedAt", void 0);
__decorate([
    Column({ type: "timestamptz", nullable: true }),
    __metadata("design:type", Object)
], LogFile.prototype, "lastSuccessAt", void 0);
__decorate([
    Column({ type: "timestamptz", nullable: true }),
    __metadata("design:type", Object)
], LogFile.prototype, "lastErrorAt", void 0);
__decorate([
    Column({ type: String, nullable: true }),
    __metadata("design:type", Object)
], LogFile.prototype, "lastError", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], LogFile.prototype, "serverId", void 0);
__decorate([
    ManyToOne(() => Server, (server) => server.files, {
        nullable: false,
        onDelete: "CASCADE",
    }),
    JoinColumn({ name: "serverId" }),
    __metadata("design:type", Object)
], LogFile.prototype, "server", void 0);
__decorate([
    OneToMany(() => Message, (message) => message.logFile),
    __metadata("design:type", Object)
], LogFile.prototype, "messages", void 0);
LogFile = __decorate([
    Entity(),
    Index(["server", "logPath"], { unique: true })
], LogFile);
export { LogFile };
//# sourceMappingURL=log_file.entity.js.map