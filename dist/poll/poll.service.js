var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, Logger, NotFoundException } from "@nestjs/common";
import { setTimeout } from "timers/promises";
import { LogFileService } from "../log_file/log_file.service.js";
import { RemoteLogReaderService } from "./RemoteLogReader.service.js";
import { decideCursor } from "./cursor-decision.js";
import { parseCompleteLines } from "./parse-lines.js";
import { logError } from "../common/errorHandlers.js";
import { MessagesService } from "../messages/messages.service.js";
import { DataSource } from "typeorm";
import { MAX_BYTES_PER_POLL } from "./RemoteLogReader.service.js";
const MAX_SKIP_CHUNKS = 64;
const LF = 0x0a;
const BASE_DELAY_MS = 1000;
const MAX_DELAY_MS = 60_000;
let PollService = class PollService {
    logFileService;
    remoteLogReaderService;
    messagesService;
    dataSource;
    loops;
    pollLogger = new Logger("PollService");
    constructor(logFileService, remoteLogReaderService, messagesService, dataSource) {
        this.logFileService = logFileService;
        this.remoteLogReaderService = remoteLogReaderService;
        this.messagesService = messagesService;
        this.dataSource = dataSource;
        this.loops = new Map();
    }
    async poolCycle(id) {
        try {
            const logFile = await this.logFileService.findOneWithServer(id);
            if (!logFile.isEnabled)
                return "stop";
            const { inode, size } = await this.remoteLogReaderService.getRemoteLogStat(logFile);
            const decision = decideCursor({ inode: logFile.inode, offset: logFile.byteOffset }, { inode, size });
            if (decision.kind === "nothing")
                return "continue";
            const generation = decision.kind === "reset" ? logFile.generation + 1 : logFile.generation;
            const chunk = await this.remoteLogReaderService.getRemoteBytes(logFile, decision.from);
            const { lines, consumedBytes } = parseCompleteLines(chunk, decision.from);
            this.pollLogger.debug(`${decision.kind} from ${decision.from}: ${lines.length} lines, ${consumedBytes} bytes`);
            const fullChunk = chunk.length === MAX_BYTES_PER_POLL;
            if (fullChunk && consumedBytes === 0) {
                return await this.skipOversizedLine(logFile, decision.from, chunk.length, inode, generation);
            }
            await this.commit(logFile, { inode, byteOffset: decision.from + consumedBytes, generation }, lines);
            return fullChunk ? "more" : "continue";
        }
        catch (error) {
            if (error instanceof NotFoundException) {
                this.pollLogger.warn(`Log file ${id} no longer exists, stopping its loop`);
                return "stop";
            }
            logError(error, this.pollLogger, `Poll cycle for file ${id} failed`);
            await this.recordError(id, error);
            return "error";
        }
    }
    async startLoop(id) {
        let existing = this.loops.get(id);
        while (existing) {
            if (!existing.abortPollCycle.signal.aborted)
                return;
            await existing.donePollCycle;
            existing = this.loops.get(id);
        }
        const abortPollCycle = new AbortController();
        const donePollCycle = this.runLoop(id, abortPollCycle).finally(() => {
            if (this.loops.get(id)?.abortPollCycle === abortPollCycle)
                this.loops.delete(id);
        });
        this.loops.set(id, { abortPollCycle, donePollCycle });
    }
    async runLoop(id, abortController) {
        const { signal } = abortController;
        let failures = 0;
        try {
            while (!signal.aborted) {
                const result = await this.poolCycle(id);
                if (result === "stop")
                    return;
                if (result === "error") {
                    failures++;
                }
                else {
                    if (failures > 0) {
                        this.pollLogger.log(`File ${id} recovered after ${failures} failed cycles`);
                        await this.recordSuccess(id);
                    }
                    failures = 0;
                }
                if (result === "more")
                    continue;
                const delay = Math.min(BASE_DELAY_MS * 2 ** Math.max(failures - 1, 0), MAX_DELAY_MS);
                await setTimeout(delay, undefined, { signal });
            }
        }
        catch (error) {
            if (error instanceof Error && error.name === "AbortError") {
                this.pollLogger.log(`Poll loop for file ${id} stopped`);
            }
            else {
                logError(error, this.pollLogger, `Poll loop for file ${id} failed`);
                await this.recordError(id, error);
            }
        }
    }
    async stopLoop(id) {
        const controller = this.loops.get(id);
        if (!controller)
            return;
        controller.abortPollCycle.abort();
        await controller?.donePollCycle;
    }
    async findLineEnd(logFile, position) {
        for (let i = 0; i < MAX_SKIP_CHUNKS; i++) {
            const chunk = await this.remoteLogReaderService.getRemoteBytes(logFile, position);
            const newline = chunk.indexOf(LF);
            if (newline !== -1)
                return position + newline + 1;
            if (chunk.length < MAX_BYTES_PER_POLL)
                return null;
            position += chunk.length;
        }
        return null;
    }
    async skipOversizedLine(logFile, from, chunkLength, inode, generation) {
        const lineEnd = await this.findLineEnd(logFile, from + chunkLength);
        if (lineEnd === null) {
            this.pollLogger.warn(`File ${logFile.id}: line at offset ${from} exceeds ${MAX_BYTES_PER_POLL} bytes and has no end yet, retrying`);
            return "continue";
        }
        const skipped = lineEnd - from;
        this.pollLogger.warn(`File ${logFile.id}: skipping oversized line at offset ${from} (${skipped} bytes)`);
        await this.commit(logFile, { inode, byteOffset: lineEnd, generation }, [
            { startOffset: from, content: `[oversized line skipped: ${skipped} bytes]` },
        ]);
        return "more";
    }
    async commit(logFile, cursor, lines) {
        await this.dataSource.transaction(async (manager) => {
            await this.messagesService.insertBatch(logFile.id, cursor.generation, lines, manager);
            await this.logFileService.saveCursor(logFile.id, cursor, manager);
            await this.logFileService.updateSuccess(logFile.id, manager);
        });
        if (cursor.generation !== logFile.generation) {
            this.pollLogger.log(`Cursor reset for file ${logFile.id} (${logFile.logPath}): now generation ${cursor.generation}`);
        }
    }
    async recordError(id, error) {
        const message = error instanceof Error ? error.message : String(error);
        try {
            await this.logFileService.updateError(id, message);
        }
        catch (e) {
            logError(e, this.pollLogger, `Recording error for log file ${id} failed`);
        }
    }
    async recordSuccess(id) {
        try {
            await this.logFileService.updateSuccess(id);
        }
        catch (e) {
            logError(e, this.pollLogger, `Recording success for log file ${id} failed`);
        }
    }
    getLops() {
        return this.loops;
    }
};
PollService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [LogFileService,
        RemoteLogReaderService,
        MessagesService,
        DataSource])
], PollService);
export { PollService };
//# sourceMappingURL=poll.service.js.map