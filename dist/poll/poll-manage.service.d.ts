import { OnApplicationBootstrap, BeforeApplicationShutdown } from "@nestjs/common";
import { PollService } from "./poll.service.js";
import { LogFileService } from "../log_file/log_file.service.js";
export declare class PollManageService implements OnApplicationBootstrap, BeforeApplicationShutdown {
    private readonly logFileService;
    private readonly pollService;
    private logger;
    constructor(logFileService: LogFileService, pollService: PollService);
    onApplicationBootstrap(): Promise<void>;
    beforeApplicationShutdown(): Promise<void>;
    enableFileMonitoring(id: number): Promise<import("../log_file/log_file.entity.js").LogFile>;
    disableFileMonitoring(id: number): Promise<import("../log_file/log_file.entity.js").LogFile>;
    deleteLogFile(id: number): Promise<import("../log_file/log_file.entity.js").LogFile>;
}
