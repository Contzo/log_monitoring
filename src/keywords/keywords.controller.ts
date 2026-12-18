import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, UseGuards,
} from "@nestjs/common";
import { KeywordsService } from "./keywords.service.js";
import { CreateKeywordDto, KeywordDto } from "./keywords.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { AdminGuard } from "../guards/admin.guard.js";

@Controller("keywords")
export class KeywordsController {
  constructor(private readonly keywordsService: KeywordsService) {}

  // any logged-in user (global AuthGuard)
  @Get()
  @Serialize(KeywordDto)
  findAll() {
    return this.keywordsService.findAll();
  }

  @Post()
  @UseGuards(AdminGuard)
  @Serialize(KeywordDto)
  create(@Body() body: CreateKeywordDto) {
    return this.keywordsService.create(body);
  }

  @Delete(":id")
  @UseGuards(AdminGuard)
  @HttpCode(204)
  remove(@Param("id", ParseIntPipe) id: number) {
    return this.keywordsService.remove(id);
  }
}
