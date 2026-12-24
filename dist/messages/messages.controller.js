var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Controller, Get, Param, ParseIntPipe, Query } from "@nestjs/common";
import { MessagesService } from "./messages.service.js";
import { MessagesQueryDTO } from "./dtos/messages-query.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { MessageEnvelope } from "./dtos/MessageEnvelope.dto.js";
import { MessageDto } from "./dtos/MessageDto.dto.js";
let MessagesController = class MessagesController {
    messageService;
    constructor(messageService) {
        this.messageService = messageService;
    }
    findMessage(id) {
        return this.messageService.findOne(id);
    }
    find(query) {
        return this.messageService.find(query);
    }
};
__decorate([
    Get(":id"),
    Serialize(MessageDto),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], MessagesController.prototype, "findMessage", null);
__decorate([
    Get(),
    Serialize(MessageEnvelope),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [MessagesQueryDTO]),
    __metadata("design:returntype", void 0)
], MessagesController.prototype, "find", null);
MessagesController = __decorate([
    Controller("messages"),
    __metadata("design:paramtypes", [MessagesService])
], MessagesController);
export { MessagesController };
//# sourceMappingURL=messages.controller.js.map