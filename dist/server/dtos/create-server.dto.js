var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, IsNotEmpty, IsIP, IsInt, Min, Max } from "class-validator";
export class CreateServerDTO {
    serverName;
    serverIp;
    sshUser;
    sshPort;
}
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateServerDTO.prototype, "serverName", void 0);
__decorate([
    IsIP(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateServerDTO.prototype, "serverIp", void 0);
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateServerDTO.prototype, "sshUser", void 0);
__decorate([
    IsInt(),
    IsNotEmpty(),
    Min(1),
    Max(65535),
    __metadata("design:type", Number)
], CreateServerDTO.prototype, "sshPort", void 0);
//# sourceMappingURL=create-server.dto.js.map