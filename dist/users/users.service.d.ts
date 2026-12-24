import { Repository } from "typeorm";
import { User } from "./user.entity.js";
export declare class UsersService {
    private repository;
    constructor(repository: Repository<User>);
    create(username: string, password: string): Promise<User>;
    findOne(id: number): Promise<User | null>;
    find(username: string): Promise<User[] | []>;
    update(id: number, attrs: Partial<User>): Promise<User>;
    remove(id: number): Promise<void>;
}
