import { Injectable } from "@nestjs/common";
import { SshService, type SshConfig } from "../ssh/ssh.service.js";
import { LogFile } from "../log_file/log_file.entity.js";
import { assertSuccess, stderrText, MAX_STDERR_IN_MESSAGE } from "../ssh/exec-result.js";
import { RemoteCommandError } from "../ssh/exec-result.js";

export const MAX_BYTES_PER_POLL = 65536;

export interface RemoteLogState {
  inode: string;
  size: number;
}
@Injectable()
export class RemoteLogReaderService {
  constructor(private readonly sshService: SshService) {}

  async getRemoteLogStat(logFile: LogFile): Promise<RemoteLogState> {
    const sshConfig = this.getSshConfigFromLogFile(logFile);
    const quotedArgs = this.quoteArg(logFile.logPath);
    const result = assertSuccess(
      await this.sshService.execute(
        logFile.serverId,
        sshConfig,
        `stat -c '%i %s' -- ${quotedArgs}`,
      ),
    );
    const [inode, size] = result.trim().split(" ");
    if (!inode || !Number.isInteger(parseInt(size)))
      throw new Error(`File ${logFile.logPath} inode or size not valid`);
    return {
      inode,
      size: parseInt(size),
    };
  }

  // Returns raw bytes starting at byte offset `from` (0-based); tail -c is 1-based.
  async getRemoteBytes(logFile: LogFile, from: number): Promise<Buffer> {
    const sshConfig = this.getSshConfigFromLogFile(logFile);
    const quotedLogPath = this.quoteArg(logFile.logPath);
    const result = await this.sshService.execute(
      logFile.serverId,
      sshConfig,
      `tail -c +${from + 1} -- ${quotedLogPath} | head -c ${MAX_BYTES_PER_POLL}`,
    );
    assertSuccess(result);
    if (result.stdout.length === 0 && result.stderr.length > 0) {
      const reason = stderrText(result).trim().slice(0, MAX_STDERR_IN_MESSAGE);
      throw new RemoteCommandError(`Could not read ${logFile.logPath}: ${reason}`, result);
    }
    return result.stdout;
  }

  /*//////////////////////////////////////////////////////////////
                       Private functions
//////////////////////////////////////////////////////////////*/
  private getSshConfigFromLogFile(logFile: LogFile): SshConfig {
    return {
      username: logFile.server.sshUser,
      port: logFile.server.sshPort,
      host: logFile.server.serverIp,
    };
  }

  private quoteArg(arg: string): string {
    const escaped = [...arg].map((char) => (char === "'" ? "'\\''" : char)).join("");

    return `'${escaped}'`;
  }
}
