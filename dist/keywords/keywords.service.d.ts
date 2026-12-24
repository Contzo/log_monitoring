import { Repository } from "typeorm";
import { KeyWord } from "./keywords.entity.js";
import { CreateKeywordDto } from "./keywords.dto.js";
export declare class KeywordsService {
    private readonly repository;
    constructor(repository: Repository<KeyWord>);
    findAll(): Promise<KeyWord[]>;
    create(dto: CreateKeywordDto): Promise<KeyWord>;
    remove(id: number): Promise<void>;
}
