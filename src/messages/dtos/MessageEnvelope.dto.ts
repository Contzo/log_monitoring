import { Expose, Type } from "class-transformer";
import { MessageDto } from "./MessageDto.dto.js";

export class MessageEnvelope {
  @Expose()
  @Type(() => MessageDto)
  messages: MessageDto[];

  @Expose()
  nextCursor: number | null;
}
