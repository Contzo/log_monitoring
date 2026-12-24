export interface ParsedLine {
    startOffset: number;
    content: string;
}
export interface ParseResult {
    lines: ParsedLine[];
    consumedBytes: number;
}
export declare function parseCompleteLines(chunk: Buffer, baseOffset: number): ParseResult;
