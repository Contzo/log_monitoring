import type { Message } from "../../data/message";
import Table from "../../lib/ui/Table";
import { type LogFileRecord } from "../../data/log_files";
import { ServerRecord } from "../../data/server";

const rowLayout = "h-9 items-center gap-6 px-3";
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
              <Table.Row class={[rowLayout, "border-line-row not-last:border-b"]}>
                <span role="cell" class={monoCell}>
                  {formatDate(message.createdAt)}
                </span>
                <span role="cell" class="truncate">
                  {props.servers[logFile().serverId].serverName}
                </span>
                <span role="cell" class={monoCell} title={logFile()?.logPath}>
                  {props.logFiles[message.logFileId].logPath}
                </span>
                <span role="cell" class={monoCell} title={message.text}>
                  {message.text}
                </span>
              </Table.Row>
            );
          }}
        />
      </Table>
    </>
  );
}
