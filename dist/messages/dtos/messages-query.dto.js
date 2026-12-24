var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Transform, Type } from "class-transformer";
import { IsInt, Min, Max, IsOptional, IsDate, IsString, MaxLength, NotContains, } from "class-validator";
export class MessagesQueryDTO {
    logFileId;
    serverId;
    limit = 20;
    before;
    from;
    to;
    q;
}
__decorate([
    Transform(({ value }) => Number(value)),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], MessagesQueryDTO.prototype, "logFileId", void 0);
__decorate([
    Transform(({ value }) => Number(value)),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], MessagesQueryDTO.prototype, "serverId", void 0);
__decorate([
    Transform(({ value }) => Number(value)),
    IsOptional(),
    IsInt(),
    Min(1),
    Max(150),
    __metadata("design:type", Number)
], MessagesQueryDTO.prototype, "limit", void 0);
__decorate([
    Transform(({ value }) => Number(value)),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], MessagesQueryDTO.prototype, "before", void 0);
__decorate([
    Type(() => Date),
    IsOptional(),
    IsDate(),
    __metadata("design:type", Date)
], MessagesQueryDTO.prototype, "from", void 0);
__decorate([
    Type(() => Date),
    IsOptional(),
    IsDate(),
    __metadata("design:type", Date)
], MessagesQueryDTO.prototype, "to", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(200),
    NotContains("\u0000", { message: "q must not contain null characters" }),
    __metadata("design:type", String)
], MessagesQueryDTO.prototype, "q", void 0);
//# sourceMappingURL=messages-query.dto.js.map