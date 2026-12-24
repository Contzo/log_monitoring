import { LogFile } from "./log_file.entity.js";
import { EntityManager, Repository } from "typeorm";
import { CreateLogFileDto } from "./dtos/create-log-file.dto.js";
import { ServerService } from "../server/server.service.js";
export interface LogFileCursor {
    inode: string;
    byteOffset: number;
    generation: number;
}
export declare class LogFileService {
    private logFileRepository;
    private readonly serverService;
    constructor(logFileRepository: Repository<LogFile>, serverService: ServerService);
    create(newLogFile: CreateLogFileDto): Promise<LogFile>;
    findOne(id: number): Promise<LogFile>;
    findFiles(): Promise<LogFile[]>;
    enableFileMonitoring(id: number): Promise<LogFile>;
    disableFileMonitoring(id: number): Promise<LogFile>;
    finddAllEnabledLogFiles(): Promise<LogFile[]>;
    updateSuccess(id: number, manager?: EntityManager): Promise<void>;
    updateError(id: number, error: string, manager?: EntityManager): Promise<void>;
    findOneWithServer(id: number): Promise<LogFile>;
    removeLogFile(id: number): Promise<LogFile>;
    saveCursor(id: number, cursor: LogFileCursor, manager?: EntityManager): Promise<void>;
    private repository;
    private setEnabled;
}
