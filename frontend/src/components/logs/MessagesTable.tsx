import type { Message } from "../../data/message";
import Table from "../../lib/ui/Table";
import { type LogFileRecord } from "../../data/log_files";
import { ServerRecord } from "../../data/server";
import MessageCell from "./MessageCell";

const rowLayout = "gap-6 px-3";
const headerLayout = "h-9 items-center";
// 8px + 20px text + 7px + 1px border = 36px while collapsed
const bodyRowLayout = "min-h-9 items-start pt-2 pb-1.75";
const monoCell = "truncate font-mono text-xs/5";

const formatDate = (iso: string) => new Date(iso).toLocaleString("sv-SE");

export default function MessagesTable(props: {
  messages: readonly Message[];
  servers: ServerRecord;
  logFiles: LogFileRecord;
  nextCursor: number | null;
}) {
  return (
    <>
      <Table
        aria-label="Messages"
        columns={["160px", "108px", "204px", "minmax(0, 1fr)"]}
        class="overflow-hidden rounded-md border border-line bg-surface text-control text-ink"
      >
        <Table.Header
          class={[
            rowLayout,
            headerLayout,
            "border-b border-line bg-page text-xs font-semibold text-ink-secondary",
          ]}
        >
          <span role="columnheader">Received</span>
          <span role="columnheader">Server</span>
          <span role="columnheader">Log file</span>
          <span role="columnheader">Message</span>
        </Table.Header>
        <Table.Body
          data={props.messages}
          empty={<p class="px-3 py-16 text-center text-sm text-ink-secondary">No messages yet.</p>}
          render={(message) => {
            const logFile = () => props.logFiles[message.logFileId];
            return (
              <Table.Row class={[rowLayout, bodyRowLayout, "border-line-row not-last:border-b"]}>
                <span role="cell" class={monoCell}>
                  {formatDate(message.createdAt)}
                </span>
                <span role="cell" class="truncate">
                  {props.servers[logFile().serverId].serverName}
                </span>
                <span role="cell" class={monoCell} title={logFile()?.logPath}>
                  {props.logFiles[message.logFileId].logPath}
                </span>
                <MessageCell text={message.text} />
              </Table.Row>
            );
          }}
        />
      </Table>
    </>
  );
}
