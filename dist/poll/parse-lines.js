const LF = 0x0a;
const CR = 0x0d;
export function parseCompleteLines(chunk, baseOffset) {
    const lastNewline = chunk.lastIndexOf(LF);
    if (lastNewline === -1)
        return { lines: [], consumedBytes: 0 };
    const consumedBytes = lastNewline + 1;
    const lines = [];
    let lineStart = 0;
    while (lineStart < consumedBytes) {
        const newline = chunk.indexOf(LF, lineStart);
        let lineEnd = newline;
        if (lineEnd > lineStart && chunk[lineEnd - 1] === CR)
            lineEnd--;
        if (lineEnd > lineStart) {
            lines.push({
                startOffset: baseOffset + lineStart,
                content: chunk.toString("utf8", lineStart, lineEnd),
            });
        }
        lineStart = newline + 1;
    }
    return { lines, consumedBytes };
}
//# sourceMappingURL=parse-lines.js.map