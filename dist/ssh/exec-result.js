export class RemoteCommandError extends Error {
    result;
    constructor(message, result) {
        super(message);
        this.result = result;
        this.name = "RemoteCommandError";
    }
}
const MAX_STDERR_IN_MESSAGE = 300;
export function stdoutText(result) {
    return result.stdout.toString("utf8");
}
export function stderrText(result) {
    return result.stderr.toString("utf8");
}
export function isSuccess(result) {
    return result.code === 0;
}
export function assertSuccess(result) {
    if (isSuccess(result))
        return stdoutText(result);
    const reason = result.code !== null ? `exit code ${result.code}` : `signal ${result.signal ?? "unknown"}`;
    const stderr = stderrText(result).trim().slice(0, MAX_STDERR_IN_MESSAGE);
    throw new RemoteCommandError(`Command failed (${reason}): ${result.command}${stderr ? ` - ${stderr}` : ""}`, result);
}
//# sourceMappingURL=exec-result.js.map