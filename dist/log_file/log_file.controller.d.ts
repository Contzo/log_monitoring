import { LogFileService } from "./log_file.service.js";
import { CreateLogFileDto } from "./dtos/create-log-file.dto.js";
export declare class LogFileController {
    private readonly logFileService;
    constructor(logFileService: LogFileService);
    create(newLogFile: CreateLogFileDto): Promise<import("./log_file.entity.js").LogFile>;
    getFiles(): Promise<import("./log_file.entity.js").LogFile[]>;
    getFile(id: number): Promise<import("./log_file.entity.js").LogFile>;
}
