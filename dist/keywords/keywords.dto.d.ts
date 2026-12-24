import { type Severity } from "./keywords.entity.js";
export declare class CreateKeywordDto {
    keyword: string;
    severity: Severity;
}
export declare class KeywordDto {
    id: number;
    keyword: string;
    severity: Severity;
    createdAt: Date;
}
