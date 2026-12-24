export declare const SEVERITIES: readonly ["low", "medium", "high"];
export type Severity = (typeof SEVERITIES)[number];
export declare class KeyWord {
    id: number;
    keyword: string;
    severity: Severity;
    createdAt: Date;
}
