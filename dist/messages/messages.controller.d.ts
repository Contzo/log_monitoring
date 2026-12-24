import { MessagesService } from "./messages.service.js";
import { MessagesQueryDTO } from "./dtos/messages-query.dto.js";
export declare class MessagesController {
    private readonly messageService;
    constructor(messageService: MessagesService);
    findMessage(id: number): Promise<import("./message.entity.js").Message>;
    find(query: MessagesQueryDTO): Promise<import("./messages.service.js").MessagesEnvelope>;
}
