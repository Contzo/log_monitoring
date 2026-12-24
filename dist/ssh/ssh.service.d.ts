import { OnApplicationShutdown, Logger } from "@nestjs/common";
import { Client, type ConnectConfig } from "ssh2";
import { ConfigService } from "@nestjs/config";
import { type ExecResult } from "./exec-result.js";
import { Server } from "../server/server.entity.js";
import { Repository } from "typeorm";
export type SshConfig = Pick<ConnectConfig, "host" | "port" | "username">;
export declare class SshService implements OnApplicationShutdown {
    private readonly config;
    private readonly serverRepository;
    serverConnections: Map<number, Promise<Client>>;
    sshLoger: Logger;
    constructor(config: ConfigService, serverRepository: Repository<Server>);
    getServerConnection(serverId: number, config: SshConfig): Promise<Client>;
    execute(serverId: number, config: SshConfig, command: string, timeoutMs?: number): Promise<ExecResult>;
    onApplicationShutdown(): Promise<void>;
    private connect;
    private updateServer;
    closeConnection(id: number): Promise<void>;
}
