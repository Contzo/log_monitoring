import { Message } from "./message.entity.js";
import { Repository, EntityManager } from "typeorm";
import { type ParsedLine } from "../poll/parse-lines.js";
import { MessagesQueryDTO } from "./dtos/messages-query.dto.js";
export interface MessagesEnvelope {
    messages: Message[];
    nextCursor: number | null;
}
export declare class MessagesService {
    private readonly messageRepository;
    constructor(messageRepository: Repository<Message>);
    findOne(id: number): Promise<Message>;
    find({ logFileId, before, limit, to, from, serverId, q, }: MessagesQueryDTO): Promise<MessagesEnvelope>;
    insertBatch(logFileId: number, generation: number, lines: ParsedLine[], manager?: EntityManager): Promise<void>;
    private repository;
}
