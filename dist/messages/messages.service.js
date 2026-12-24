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
import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { Message } from "./message.entity.js";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
let MessagesService = class MessagesService {
    messageRepository;
    constructor(messageRepository) {
        this.messageRepository = messageRepository;
    }
    async findOne(id) {
        const message = await this.messageRepository.findOne({ where: { id } });
        if (!message)
            throw new NotFoundException(`Message with id: ${id} not found`);
        return message;
    }
    async find({ logFileId, before, limit, to, from, serverId, q, }) {
        const qb = this.messageRepository.createQueryBuilder("message");
        if (logFileId !== undefined) {
            qb.andWhere("message.logFileId = :logFileId", { logFileId });
        }
        if (before !== undefined) {
            qb.andWhere("message.id < :before", { before });
        }
        if (from !== undefined) {
            if (to !== undefined && from > to)
                throw new BadRequestException("From must be earlier than to");
            qb.andWhere("message.createdAt >= :from", { from });
        }
        if (to !== undefined) {
            qb.andWhere("message.createdAt < :to", { to });
        }
        if (q !== undefined && q.trim() !== "") {
            const escaped = q.trim().replace(/[%_!]/g, "!$&");
            qb.andWhere("LOWER(message.text) LIKE LOWER(:pattern) ESCAPE '!'", {
                pattern: `%${escaped}%`,
            });
        }
        if (serverId !== undefined) {
            qb.innerJoin("message.logFile", "logFile").andWhere("logFile.serverId = :serverId", {
                serverId,
            });
        }
        const rows = await qb
            .orderBy("message.id", "DESC")
            .limit(limit + 1)
            .getMany();
        const hasMore = rows.length > limit;
        const messages = hasMore ? rows.slice(0, limit) : rows;
        return {
            messages,
            nextCursor: hasMore ? messages[messages.length - 1].id : null,
        };
    }
    async insertBatch(logFileId, generation, lines, manager) {
        if (lines.length === 0)
            return;
        const repository = this.repository(manager);
        const messages = lines.map((line) => {
            return { text: line.content, startOffset: line.startOffset, generation, logFileId };
        });
        await repository
            .createQueryBuilder()
            .insert()
            .into(Message)
            .values(messages)
            .orIgnore()
            .execute();
    }
    repository(manager) {
        return manager ? manager.getRepository(Message) : this.messageRepository;
    }
};
MessagesService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Message)),
    __metadata("design:paramtypes", [Repository])
], MessagesService);
export { MessagesService };
//# sourceMappingURL=messages.service.js.map