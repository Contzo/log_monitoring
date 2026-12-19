import { Injectable, Logger, NotFoundException } from "@nestjs/common";
import { setTimeout } from "timers/promises";
import { LogFileCursor, LogFileService } from "../log_file/log_file.service.js";
import { RemoteLogReaderService } from "./RemoteLogReader.service.js";
import { decideCursor } from "./cursor-decision.js";
import { parseCompleteLines, ParsedLine } from "./parse-lines.js";
import { logError } from "../common/errorHandlers.js";
import { MessagesService } from "../messages/messages.service.js";
import { MessageEvents } from "../messages/message-events.service.js";
import { DataSource } from "typeorm";
import { MAX_BYTES_PER_POLL } from "./RemoteLogReader.service.js";
import { LogFile } from "../log_file/log_file.entity.js";

export type PollLoops = Map<
  number,
  {
    abortPollCycle: AbortController;
    donePollCycle: Promise<void>;
  }
>;

const MAX_SKIP_CHUNKS = 64; // scan at most 64 x 64 KiB = 4 MiB past a bad line
const LF = 0x0a;

const BASE_DELAY_MS = 1000;
const MAX_DELAY_MS = 60_000;

@Injectable()
export class PollService {
  private loops: PollLoops;
  private pollLogger = new Logger("PollService");
  constructor(
    private readonly logFileService: LogFileService,
    private readonly remoteLogReaderService: RemoteLogReaderService,
    private readonly messagesService: MessagesService,
    private readonly dataSource: DataSource,
    private readonly messageEvents: MessageEvents,
  ) {
    this.loops = new Map();
  }
  async poolCycle(id: number): Promise<"continue" | "stop" | "more" | "error"> {
    try {
      const logFile = await this.logFileService.findOneWithServer(id);
      if (!logFile.isEnabled) return "stop";

      const { inode, size } = await this.remoteLogReaderService.getRemoteLogStat(logFile);
      const decision = decideCursor(
        { inode: logFile.inode, offset: logFile.byteOffset },
        { inode, size },
      );
      if (decision.kind === "nothing") return "continue";

      const generation = decision.kind === "reset" ? logFile.generation + 1 : logFile.generation;
      const chunk = await this.remoteLogReaderService.getRemoteBytes(logFile, decision.from);
      const { lines, consumedBytes } = parseCompleteLines(chunk, decision.from);
      this.pollLogger.debug(
        `${decision.kind} from ${decision.from}: ${lines.length} lines, ${consumedBytes} bytes`,
      );

      const fullChunk = chunk.length === MAX_BYTES_PER_POLL;
      if (fullChunk && consumedBytes === 0) {
        return await this.skipOversizedLine(
          logFile,
          decision.from,
          chunk.length,
          inode,
          generation,
        );
      }

      await this.commit(
        logFile,
        { inode, byteOffset: decision.from + consumedBytes, generation },
        lines,
      );
      return fullChunk ? "more" : "continue";
    } catch (error) {
      if (error instanceof NotFoundException) {
        this.pollLogger.warn(`Log file ${id} no longer exists, stopping its loop`);
        return "stop";
      }
      logError(error, this.pollLogger, `Poll cycle for file ${id} failed`);
      await this.recordError(id, error);

      return "error";
    }
  }

  async startLoop(id: number) {
    let existing = this.loops.get(id);
    while (existing) {
      if (!existing.abortPollCycle.signal.aborted) return; // running normally
      await existing.donePollCycle;
      existing = this.loops.get(id); // look again: someone may have registered a new loop
    }

    const abortPollCycle = new AbortController();
    const donePollCycle = this.runLoop(id, abortPollCycle).finally(() => {
      if (this.loops.get(id)?.abortPollCycle === abortPollCycle) this.loops.delete(id);
    });
    this.loops.set(id, { abortPollCycle, donePollCycle });
  }

  private async runLoop(id: number, abortController: AbortController) {
    const { signal } = abortController;
    let failures = 0;
    try {
      while (!signal.aborted) {
        const result = await this.poolCycle(id);
        if (result === "stop") return;

        if (result === "error") {
          failures++;
        } else {
          if (failures > 0) {
            this.pollLogger.log(`File ${id} recovered after ${failures} failed cycles`);
            await this.recordSuccess(id);
          }
          failures = 0;
        }

        if (result === "more") continue; // catch-up: poll again right away

        const delay = Math.min(BASE_DELAY_MS * 2 ** Math.max(failures - 1, 0), MAX_DELAY_MS);
        await setTimeout(delay, undefined, { signal });
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        this.pollLogger.log(`Poll loop for file ${id} stopped`);
      } else {
        logError(error, this.pollLogger, `Poll loop for file ${id} failed`);
        await this.recordError(id, error);
      }
    }
  }

  async stopLoop(id: number) {
    const controller = this.loops.get(id);
    if (!controller) return;
    controller.abortPollCycle.abort();
    await controller?.donePollCycle;
  }

  /*//////////////////////////////////////////////////////////////
                       Private functions
//////////////////////////////////////////////////////////////*/

  private async findLineEnd(logFile: LogFile, position: number): Promise<number | null> {
    for (let i = 0; i < MAX_SKIP_CHUNKS; i++) {
      const chunk = await this.remoteLogReaderService.getRemoteBytes(logFile, position);
      const newline = chunk.indexOf(LF);
      if (newline !== -1) return position + newline + 1;
      if (chunk.length < MAX_BYTES_PER_POLL) return null; // hit EOF: line still being written
      position += chunk.length;
    }
    return null;
  }
  private async skipOversizedLine(
    logFile: LogFile,
    from: number,
    chunkLength: number,
    inode: string,
    generation: number,
  ): Promise<"more" | "continue"> {
    const lineEnd = await this.findLineEnd(logFile, from + chunkLength);
    if (lineEnd === null) {
      this.pollLogger.warn(
        `File ${logFile.id}: line at offset ${from} exceeds ${MAX_BYTES_PER_POLL} bytes and has no end yet, retrying`,
      );
      return "continue";
    }
    const skipped = lineEnd - from;
    this.pollLogger.warn(
      `File ${logFile.id}: skipping oversized line at offset ${from} (${skipped} bytes)`,
    );
    await this.commit(logFile, { inode, byteOffset: lineEnd, generation }, [
      { startOffset: from, content: `[oversized line skipped: ${skipped} bytes]` },
    ]);
    return "more";
  }

  private async commit(logFile: LogFile, cursor: LogFileCursor, lines: ParsedLine[]) {
    const inserted = await this.dataSource.transaction(async (manager) => {
      const rows = await this.messagesService.insertBatch(
        logFile.id,
        cursor.generation,
        lines,
        manager,
      );
      await this.logFileService.saveCursor(logFile.id, cursor, manager);
      await this.logFileService.updateSuccess(logFile.id, manager);
      return rows;
    });
    // After the commit, so clients never see messages that were rolled back
    inserted.forEach((message) => this.messageEvents.emit(message));
    if (cursor.generation !== logFile.generation) {
      this.pollLogger.log(
        `Cursor reset for file ${logFile.id} (${logFile.logPath}): now generation ${cursor.generation}`,
      );
    }
  }

  private async recordError(id: number, error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    try {
      await this.logFileService.updateError(id, message);
    } catch (e) {
      logError(e, this.pollLogger, `Recording error for log file ${id} failed`);
    }
  }

  private async recordSuccess(id: number) {
    try {
      await this.logFileService.updateSuccess(id);
    } catch (e) {
      logError(e, this.pollLogger, `Recording success for log file ${id} failed`);
    }
  }
  /*//////////////////////////////////////////////////////////////
                       Getter functions
//////////////////////////////////////////////////////////////*/
  getLops() {
    return this.loops;
  }
}
