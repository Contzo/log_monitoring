import { PollManageService } from "./poll-manage.service.js";
export declare class PollController {
    private readonly pollManagerService;
    constructor(pollManagerService: PollManageService);
    enableLogFileMonitor(id: number): Promise<import("../log_file/log_file.entity.js").LogFile>;
    disableLogFileMonitor(id: number): Promise<import("../log_file/log_file.entity.js").LogFile>;
    deleteFile(id: number): Promise<import("../log_file/log_file.entity.js").LogFile>;
}
