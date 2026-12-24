import { Repository } from "typeorm";
import { Server } from "./server.entity.js";
import { CreateServerDTO } from "./dtos/create-server.dto.js";
import { UpdateServerDto } from "./dtos/update-server.dto.js";
import { SshService } from "../ssh/ssh.service.js";
import { Message } from "../messages/message.entity.js";
export interface ConnectionTestResult {
    ok: boolean;
    output: string;
}
export declare class ServerService {
    private readonly serverRepository;
    private readonly sshService;
    private readonly messageRepository;
    private readonly serverLogger;
    constructor(serverRepository: Repository<Server>, sshService: SshService, messageRepository: Repository<Message>);
    create(newServer: CreateServerDTO): Promise<Server>;
    findServers(): Promise<Server[]>;
    findOne(id: number): Promise<Server>;
    update(id: number, attrs: UpdateServerDto): Promise<Server>;
    delete(id: number): Promise<void>;
    testConnection(id: number): Promise<ConnectionTestResult>;
}
