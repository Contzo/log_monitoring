import { type Relation } from "typeorm";
import { Server } from "../server/server.entity.js";
import { Message } from "../messages/message.entity.js";
export declare class LogFile {
    id: number;
    logPath: string;
    isEnabled: boolean;
    inode: string | null;
    byteOffset: number;
    generation: number;
    createdAt: Date;
    updatedAt: Date;
    lastSuccessAt: Date | null;
    lastErrorAt: Date | null;
    lastError: string | null;
    readonly serverId: number;
    server: Relation<Server>;
    messages: Relation<Message[]>;
}
