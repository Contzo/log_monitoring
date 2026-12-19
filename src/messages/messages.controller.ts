import {
  Controller,
  Get,
  type MessageEvent,
  Param,
  ParseIntPipe,
  Query,
  Sse,
} from "@nestjs/common";
import { MessagesService } from "./messages.service.js";
import { MessagesQueryDTO } from "./dtos/messages-query.dto.js";
import { Serialize } from "../interceptors/serialize.interceptor.js";
import { MessageEnvelope } from "./dtos/MessageEnvelope.dto.js";
import { MessageDto } from "./dtos/MessageDto.dto.js";
import { MessageEvents } from "./message-events.service.js";
import { Observable } from "rxjs";

@Controller("messages")
export class MessagesController {
  // Add basic getters

  constructor(
    private readonly messageService: MessagesService,
    private readonly messageEventsService: MessageEvents,
  ) {}

  // ── SSE message stream ───────────────────
  @Sse("stream")
  sse(): Observable<MessageEvent> {
    return this.messageEventsService.stream();
  }

  // ── GET /messages/:id ────────────────────
  @Get(":id")
  @Serialize(MessageDto)
  findMessage(@Param("id", ParseIntPipe) id: number) {
    return this.messageService.findOne(id);
  }

  // ── GET /messages - get all the messages ─
  @Get()
  @Serialize(MessageEnvelope)
  find(@Query() query: MessagesQueryDTO) {
    return this.messageService.find(query);
  }
}
