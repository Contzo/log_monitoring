import { type Relation } from "typeorm";
import { LogFile } from "../log_file/log_file.entity.js";
export declare class Message {
    id: number;
    text: string;
    readonly logFileId: number;
    startOffset: number;
    generation: number;
    logFile: Relation<LogFile>;
    createdAt: Date;
}
