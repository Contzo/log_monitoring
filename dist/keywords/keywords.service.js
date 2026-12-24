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
import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { KeyWord } from "./keywords.entity.js";
import { handleDbError } from "../common/db-errors.js";
let KeywordsService = class KeywordsService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    findAll() {
        return this.repository.find({ order: { keyword: "ASC" } });
    }
    async create(dto) {
        try {
            return await this.repository.save(this.repository.create(dto));
        }
        catch (error) {
            handleDbError(error, `Keyword "${dto.keyword}" already exists`);
        }
    }
    async remove(id) {
        const result = await this.repository.delete(id);
        if (result.affected === 0)
            throw new NotFoundException(`Keyword ${id} not found`);
    }
};
KeywordsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(KeyWord)),
    __metadata("design:paramtypes", [Repository])
], KeywordsService);
export { KeywordsService };
//# sourceMappingURL=keywords.service.js.map