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
import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, UseGuards, } from "@nestjs/common";
import { KeywordsService } from "./keywords.service.js";
import { CreateKeywordDto, KeywordDto } from "./keywords.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { AdminGuard } from "../guards/admin.guard.js";
let KeywordsController = class KeywordsController {
    keywordsService;
    constructor(keywordsService) {
        this.keywordsService = keywordsService;
    }
    findAll() {
        return this.keywordsService.findAll();
    }
    create(body) {
        return this.keywordsService.create(body);
    }
    remove(id) {
        return this.keywordsService.remove(id);
    }
};
__decorate([
    Get(),
    Serialize(KeywordDto),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], KeywordsController.prototype, "findAll", null);
__decorate([
    Post(),
    UseGuards(AdminGuard),
    Serialize(KeywordDto),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateKeywordDto]),
    __metadata("design:returntype", void 0)
], KeywordsController.prototype, "create", null);
__decorate([
    Delete(":id"),
    UseGuards(AdminGuard),
    HttpCode(204),
    __param(0, Param("id", ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], KeywordsController.prototype, "remove", null);
KeywordsController = __decorate([
    Controller("keywords"),
    __metadata("design:paramtypes", [KeywordsService])
], KeywordsController);
export { KeywordsController };
//# sourceMappingURL=keywords.controller.js.map