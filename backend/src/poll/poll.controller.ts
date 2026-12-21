import { Controller, Patch, Param, Delete, ParseIntPipe, UseGuards } from "@nestjs/common";
import { PollManageService } from "./poll-manage.service.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { LogFileDTO } from "../log_file/dtos/log-file.dto.js";
import { AdminGuard } from "../guards/admin.guard.js";

@UseGuards(AdminGuard)
@Serialize(LogFileDTO)
@Controller("log-file")
export class PollController {
  constructor(private readonly pollManagerService: PollManageService) {}
  // ── Patch log-file/enable/:id ─────────────
  @Patch("/enable/:id")
  enableLogFileMonitor(@Param("id", ParseIntPipe) id: number) {
    return this.pollManagerService.enableFileMonitoring(id);
  }

  // ── Patch log-file/disable/:id ─────────────
  @Patch("/disable/:id")
  disableLogFileMonitor(@Param("id", ParseIntPipe) id: number) {
    return this.pollManagerService.disableFileMonitoring(id);
  }
  @Delete(":id")
  deleteFile(@Param("id", ParseIntPipe) id: number) {
    return this.pollManagerService.deleteLogFile(id);
  }
}
