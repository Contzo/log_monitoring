import type { Message } from "./message";

// Temporary sample data, newest first. Replace with GET /api/messages.
export const staticMessages: Message[] = [
  {
    id: 112,
    text: "Link down on interface ge-0/0/1",
    logFileId: 1,
    createdAt: "2026-12-21T10:40:58.000Z",
  },
  {
    id: 111,
    text: "Backup completed in 42 s",
    logFileId: 4,
    createdAt: "2026-12-21T10:40:51.000Z",
  },
  {
    id: 110,
    text: "Authentication failure for user operator",
    logFileId: 2,
    createdAt: "2026-12-21T10:40:37.000Z",
  },
  {
    id: 109,
    text: "Disk usage at 91% on /var",
    logFileId: 3,
    createdAt: "2026-12-21T10:40:22.000Z",
  },
  {
    id: 108,
    text: "Scheduled poll finished: 128 devices, 0 unreachable",
    logFileId: 2,
    createdAt: "2026-12-21T10:40:09.000Z",
  },
  {
    id: 107,
    text: "SNMP trap processing failed for device core-sw-01 (10.0.20.4): unexpected varbind type in linkDown notification, trap discarded",
    logFileId: 2,
    createdAt: "2026-12-21T10:39:54.000Z",
  },
  {
    id: 106,
    text: "Link up on interface ge-0/0/3",
    logFileId: 3,
    createdAt: "2026-12-21T10:39:40.000Z",
  },
  {
    id: 105,
    text: "Configuration reload requested by admin",
    logFileId: 4,
    createdAt: "2026-12-21T10:39:28.000Z",
  },
  {
    id: 104,
    text: "Fan speed above normal on chassis 1",
    logFileId: 1,
    createdAt: "2026-12-21T10:39:15.000Z",
  },
  {
    id: 103,
    text: "User operator signed in from 10.0.14.22",
    logFileId: 2,
    createdAt: "2026-12-21T10:39:02.000Z",
  },
  {
    id: 102,
    text: "Database vacuum finished in 8 s",
    logFileId: 4,
    createdAt: "2026-12-21T10:38:47.000Z",
  },
  {
    id: 101,
    text: "Link down on interface xe-0/1/0",
    logFileId: 3,
    createdAt: "2026-12-21T10:38:31.000Z",
  },
];

// Temporary: messages only carry logFileId, so the names have to be looked up.
// Replace with GET /api/server and GET /api/log-file, joined by id.
export const staticLogFiles: Record<number, { serverName: string; logPath: string }> = {
  1: { serverName: "nms-north", logPath: "/var/log/nms/alarms.log" },
  2: { serverName: "nms-north", logPath: "/var/log/nms/app.log" },
  3: { serverName: "nms-south", logPath: "/var/log/nms/alarms.log" },
  4: { serverName: "nms-south", logPath: "/var/log/nms/app.log" },
};
