var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Expose } from "class-transformer";
export class ServerDTO {
    id;
    serverName;
    serverIp;
    sshUser;
    sshPort;
    createdAt;
    lastSuccessAt;
    lastErrorAt;
    lastError;
    updatedAt;
}
__decorate([
    Expose(),
    __metadata("design:type", Number)
], ServerDTO.prototype, "id", void 0);
__decorate([
    Expose(),
    __metadata("design:type", String)
], ServerDTO.prototype, "serverName", void 0);
__decorate([
    Expose(),
    __metadata("design:type", String)
], ServerDTO.prototype, "serverIp", void 0);
__decorate([
    Expose(),
    __metadata("design:type", String)
], ServerDTO.prototype, "sshUser", void 0);
__decorate([
    Expose(),
    __metadata("design:type", Number)
], ServerDTO.prototype, "sshPort", void 0);
__decorate([
    Expose(),
    __metadata("design:type", Date)
], ServerDTO.prototype, "createdAt", void 0);
__decorate([
    Expose(),
    __metadata("design:type", Object)
], ServerDTO.prototype, "lastSuccessAt", void 0);
__decorate([
    Expose(),
    __metadata("design:type", Object)
], ServerDTO.prototype, "lastErrorAt", void 0);
__decorate([
    Expose(),
    __metadata("design:type", Object)
], ServerDTO.prototype, "lastError", void 0);
__decorate([
    Expose(),
    __metadata("design:type", Date)
], ServerDTO.prototype, "updatedAt", void 0);
//# sourceMappingURL=server.dto.js.map