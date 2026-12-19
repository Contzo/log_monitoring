import { Observable, Subject, map } from "rxjs";
import { type InsertedMessage } from "./messages.service.js";
import { Injectable, type MessageEvent } from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { MessageDto } from "./dtos/MessageDto.dto.js";

@Injectable()
export class MessageEvents {
  private messagesSubject = new Subject<InsertedMessage>();

  emit(message: InsertedMessage) {
    this.messagesSubject.next(message);
  }

  stream(): Observable<MessageEvent> {
    return this.messagesSubject.pipe(
      map((message) => ({
        id: String(message.id),
        data: plainToInstance(MessageDto, message, { excludeExtraneousValues: true }),
      })),
    );
  }
}
