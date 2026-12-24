export function decideCursor(cursor, observed) {
    if (cursor.inode === null)
        return { kind: "reset", from: 0 };
    if (cursor.inode !== observed.inode || observed.size < cursor.offset) {
        return { kind: "reset", from: 0 };
    }
    if (observed.size === cursor.offset)
        return { kind: "nothing" };
    return { kind: "read", from: cursor.offset };
}
//# sourceMappingURL=cursor-decision.js.map