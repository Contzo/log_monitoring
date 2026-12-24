var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Injectable, Logger } from "@nestjs/common";
import { Client } from "ssh2";
import { isKnownHostKey } from "./known-keys.js";
import { readFile } from "node:fs/promises";
import { ConfigService } from "@nestjs/config";
import { Server } from "../server/server.entity.js";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
let SshService = class SshService {
    config;
    serverRepository;
    serverConnections = new Map();
    sshLoger = new Logger("SshService");
    constructor(config, serverRepository) {
        this.config = config;
        this.serverRepository = serverRepository;
    }
    getServerConnection(serverId, config) {
        const existent = this.serverConnections.get(serverId);
        if (existent)
            return existent;
        const attempt = this.connect(serverId, config);
        this.serverConnections.set(serverId, attempt);
        const removeIfCurrent = () => {
            if (this.serverConnections.get(serverId) === attempt) {
                this.serverConnections.delete(serverId);
            }
        };
        attempt.then((client) => client.once("close", removeIfCurrent), removeIfCurrent);
        return attempt;
    }
    async execute(serverId, config, command, timeoutMs = 15_000) {
        const client = await this.getServerConnection(serverId, config);
        return new Promise((resolve, reject) => {
            client.exec(command, (error, stream) => {
                if (error)
                    return reject(error);
                const stdout = [];
                const stderr = [];
                const timer = setTimeout(() => {
                    reject(new Error(`Command timed out after ${timeoutMs} ms: ${command}`));
                    stream.close();
                }, timeoutMs);
                stream.on("data", (chunk) => stdout.push(chunk));
                stream.stderr.on("data", (chunk) => stderr.push(chunk));
                stream.on("close", (code, signal) => {
                    clearTimeout(timer);
                    resolve({
                        command,
                        stdout: Buffer.concat(stdout),
                        stderr: Buffer.concat(stderr),
                        code,
                        signal,
                    });
                });
            });
        });
    }
    async onApplicationShutdown() {
        const attempts = [...this.serverConnections.values()];
        this.serverConnections.clear();
        const results = await Promise.allSettled(attempts);
        results.forEach((result) => {
            if (result.status == "fulfilled")
                result.value.end();
        });
    }
    async connect(serverId, config) {
        const knownHosts = await readFile(this.config.getOrThrow("KNOWN_HOSTS_PATH"), "utf8");
        const privateKey = await readFile(this.config.getOrThrow("SSH_PRIVATE_KEY"), "utf8");
        return new Promise((resolve, reject) => {
            const client = new Client();
            let hostKeyRejected = false;
            client.on("ready", async () => {
                this.sshLoger.log(`Connected to server: ${serverId}`);
                resolve(client);
                await this.updateServer(serverId, { lastSuccessAt: new Date() });
            });
            client.on("error", async (err) => {
                this.sshLoger.error(`SSH error on server ${serverId}:`, err.stack);
                const error = hostKeyRejected
                    ? new Error(`Host key for ${config.host}:${config.port} is unknown or changed`)
                    : err;
                reject(error);
                await this.updateServer(serverId, {
                    lastErrorAt: new Date(),
                    lastError: error.message,
                });
            });
            client.connect({
                ...config,
                privateKey,
                readyTimeout: 10_000,
                keepaliveInterval: 10_000,
                keepaliveCountMax: 3,
                hostVerifier: (key) => {
                    const ok = isKnownHostKey(knownHosts, config.host, config.port ?? 22, key);
                    if (!ok)
                        hostKeyRejected = true;
                    return ok;
                },
            });
        });
    }
    async updateServer(id, attrs) {
        try {
            const result = await this.serverRepository.update(id, attrs);
            if (result.affected === 0) {
                this.sshLoger.warn(`Server ${id} not found when updating its state`);
            }
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            const stack = error instanceof Error ? error.stack : undefined;
            this.sshLoger.error(`Failed to update server ${id}: ${message}`, stack);
        }
    }
    async closeConnection(id) {
        const attempt = this.serverConnections.get(id);
        if (!attempt)
            return;
        this.serverConnections.delete(id);
        try {
            const client = await attempt;
            client.end();
            this.sshLoger.log(`Closed connection to server: ${id}`);
        }
        catch {
        }
    }
};
SshService = __decorate([
    Injectable(),
    __param(1, InjectRepository(Server)),
    __metadata("design:paramtypes", [ConfigService,
        Repository])
], SshService);
export { SshService };
//# sourceMappingURL=ssh.service.js.map