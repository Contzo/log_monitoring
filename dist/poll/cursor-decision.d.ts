export type Cursor = {
    inode: string | null;
    offset: number;
};
export type Observed = {
    inode: string;
    size: number;
};
export type CursorDecision = {
    kind: "nothing";
} | {
    kind: "read";
    from: number;
} | {
    kind: "reset";
    from: 0;
};
export declare function decideCursor(cursor: Cursor, observed: Observed): CursorDecision;
