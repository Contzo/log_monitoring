import { Controller, Post, Body, Get, ParseIntPipe, Param, UseGuards } from "@nestjs/common";
import { LogFileService } from "./log_file.service.js";
import { CreateLogFileDto } from "./dtos/create-log-file.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { LogFileDTO } from "./dtos/log-file.dto.js";
import { AdminGuard } from "../guards/admin.guard.js";

@Controller("log-file")
@Serialize(LogFileDTO)
export class LogFileController {
  constructor(private readonly logFileService: LogFileService) {}
  // ── POST log-file ────────────────────────
  @Post()
  @UseGuards(AdminGuard)
  async create(@Body() newLogFile: CreateLogFileDto) {
    return this.logFileService.create(newLogFile);
  }

  // ── GET log-file ─────────────────────────
  @Get()
  getFiles() {
    return this.logFileService.findFiles();
  }

  // ── GET file by id ───────────────────────
  @Get(":id")
  getFile(@Param("id", ParseIntPipe) id: number) {
    return this.logFileService.findOne(id);
  }
}
