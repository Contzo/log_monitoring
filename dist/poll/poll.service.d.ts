import { LogFileService } from "../log_file/log_file.service.js";
import { RemoteLogReaderService } from "./RemoteLogReader.service.js";
import { MessagesService } from "../messages/messages.service.js";
import { DataSource } from "typeorm";
export type PollLoops = Map<number, {
    abortPollCycle: AbortController;
    donePollCycle: Promise<void>;
}>;
export declare class PollService {
    private readonly logFileService;
    private readonly remoteLogReaderService;
    private readonly messagesService;
    private readonly dataSource;
    private loops;
    private pollLogger;
    constructor(logFileService: LogFileService, remoteLogReaderService: RemoteLogReaderService, messagesService: MessagesService, dataSource: DataSource);
    poolCycle(id: number): Promise<"continue" | "stop" | "more" | "error">;
    startLoop(id: number): Promise<void>;
    private runLoop;
    stopLoop(id: number): Promise<void>;
    private findLineEnd;
    private skipOversizedLine;
    private commit;
    private recordError;
    private recordSuccess;
    getLops(): PollLoops;
}
