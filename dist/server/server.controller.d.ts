import { ServerService } from "./server.service.js";
import { CreateServerDTO } from "./dtos/create-server.dto.js";
import { UpdateServerDto } from "./dtos/update-server.dto.js";
export declare class ServerController {
    private readonly serverService;
    constructor(serverService: ServerService);
    addServer(newServer: CreateServerDTO): Promise<import("./server.entity.js").Server>;
    find(): Promise<import("./server.entity.js").Server[]>;
    findOne(id: number): Promise<import("./server.entity.js").Server>;
    update(id: number, attributes: UpdateServerDto): Promise<import("./server.entity.js").Server>;
    delete(id: number): Promise<void>;
    testConnection(id: number): Promise<import("./server.service.js").ConnectionTestResult>;
}
