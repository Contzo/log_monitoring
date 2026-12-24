var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, Index, CreateDateColumn, JoinColumn, } from "typeorm";
import { LogFile } from "../log_file/log_file.entity.js";
import { bigintToNumber } from "../common/transformers.js";
let Message = class Message {
    id;
    text;
    logFileId;
    startOffset;
    generation;
    logFile;
    createdAt;
};
__decorate([
    PrimaryGeneratedColumn("increment", { type: "bigint" }),
    __metadata("design:type", Number)
], Message.prototype, "id", void 0);
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], Message.prototype, "text", void 0);
__decorate([
    Column(),
    __metadata("design:type", Number)
], Message.prototype, "logFileId", void 0);
__decorate([
    Column({ type: "bigint", transformer: bigintToNumber }),
    __metadata("design:type", Number)
], Message.prototype, "startOffset", void 0);
__decorate([
    Column({ type: "bigint", default: 0, transformer: bigintToNumber }),
    __metadata("design:type", Number)
], Message.prototype, "generation", void 0);
__decorate([
    JoinColumn({ name: "logFileId" }),
    ManyToOne(() => LogFile, (logFile) => logFile.messages, { nullable: false, onDelete: "CASCADE" }),
    __metadata("design:type", Object)
], Message.prototype, "logFile", void 0);
__decorate([
    CreateDateColumn({ type: "timestamptz" }),
    __metadata("design:type", Date)
], Message.prototype, "createdAt", void 0);
Message = __decorate([
    Entity(),
    Index(["logFile", "generation", "startOffset"], { unique: true }),
    Index(["logFile", "id"])
], Message);
export { Message };
//# sourceMappingURL=message.entity.js.map