export interface ExecResult {
    command: string;
    stdout: Buffer;
    stderr: Buffer;
    code: number | null;
    signal: string | null;
}
export declare class RemoteCommandError extends Error {
    readonly result: ExecResult;
    constructor(message: string, result: ExecResult);
}
export declare function stdoutText(result: ExecResult): string;
export declare function stderrText(result: ExecResult): string;
export declare function isSuccess(result: ExecResult): boolean;
export declare function assertSuccess(result: ExecResult): string;
