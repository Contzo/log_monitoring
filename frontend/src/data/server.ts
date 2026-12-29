import { query } from "@solidjs/router";
import { apiGet } from "../lib/apiGet";

export interface Server {
  id: number;
  serverName: string;
  serverIp: string;
  sshUser: string;
  sshPort: number;
  createdAt: Date;
  lastSuccessAt: Date | null;
  lastErrorAt: Date | null;
  lastError: string | null;
  updatedAt: Date;
}
export type ServerRecord = Record<number, Server>;

export const getServers = query(async () => {
  const servers = await apiGet<Server[]>("/server", "Could not load servers. Try again.");
  const logFilesRecord: ServerRecord = {};
  servers.forEach((server) => (logFilesRecord[server.id] = server));
  return logFilesRecord;
}, "servers");
