import { SshService } from "../ssh/ssh.service.js";
import { LogFile } from "../log_file/log_file.entity.js";
export declare const MAX_BYTES_PER_POLL = 65536;
export interface RemoteLogState {
    inode: string;
    size: number;
}
export declare class RemoteLogReaderService {
    private readonly sshService;
    constructor(sshService: SshService);
    getRemoteLogStat(logFile: LogFile): Promise<RemoteLogState>;
    getRemoteBytes(logFile: LogFile, from: number): Promise<Buffer>;
    private getSshConfigFromLogFile;
    private quoteArg;
}
