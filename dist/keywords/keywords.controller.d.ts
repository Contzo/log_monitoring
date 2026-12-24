import { KeywordsService } from "./keywords.service.js";
import { CreateKeywordDto } from "./keywords.dto.js";
export declare class KeywordsController {
    private readonly keywordsService;
    constructor(keywordsService: KeywordsService);
    findAll(): Promise<import("./keywords.entity.js").KeyWord[]>;
    create(body: CreateKeywordDto): Promise<import("./keywords.entity.js").KeyWord>;
    remove(id: number): Promise<void>;
}
