import { MessageDto } from "./MessageDto.dto.js";
export declare class MessageEnvelope {
    messages: MessageDto[];
    nextCursor: number | null;
}
