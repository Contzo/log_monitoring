import { type Relation } from "typeorm";
import { LogFile } from "../log_file/log_file.entity.js";
export declare class Server {
    id: number;
    serverName: string;
    serverIp: string;
    sshUser: string;
    sshPort: number;
    lastSuccessAt: Date | null;
    lastErrorAt: Date | null;
    lastError: string | null;
    createdAt: Date;
    updatedAt: Date;
    files: Relation<LogFile[]>;
}
