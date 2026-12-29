import { query } from "@solidjs/router";
import { apiGet } from "../lib/apiGet";

export interface LogFile {
  id: number;
  logPath: string;
  inode: string;
  byteOffset: number;
  createdAt: Date;

  serverId: number;

  isEnabled: boolean;

  updatedAt: Date;

  lastSuccessAt: Date | null;

  lastErrorAt: Date | null;

  lastError: string | null;
}

export type LogFileRecord = Record<number, LogFile>;

export const getLogFiles = query(async () => {
  const log_files = await apiGet<LogFile[]>("/log-file", "Could not load log files. Try again.");
  const logFilesRecord: LogFileRecord = {};
  log_files.forEach((logFile) => (logFilesRecord[logFile.id] = logFile));
  return logFilesRecord;
}, "log-file");
