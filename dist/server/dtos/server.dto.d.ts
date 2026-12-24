export declare class ServerDTO {
    id: number;
    serverName: string;
    serverIp: string;
    sshUser: string;
    sshPort: number;
    createdAt: Date;
    lastSuccessAt: Date | null;
    lastErrorAt: Date | null;
    lastError: string | null;
    updatedAt: Date;
}
