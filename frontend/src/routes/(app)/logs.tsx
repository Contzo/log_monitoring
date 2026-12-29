import MessagesTable from "../../components/logs/MessagesTable";
import { createMemo, createSignal } from "solid-js";
import { getMessages } from "../../data/message";
import Pagination from "../../components/ui/Pagination";
import { useLogFilesContext } from "../../contexts/LogFileContext";
import { useServerContext } from "../../contexts/ServerContext";
import { defineFileRoute } from "@solidjs/router/fs";

export const route = defineFileRoute("/api/logs", {
  preload: () => {
    void getMessages({});
  },
});
export default function Logs() {
  // ── Signals ──────────────────────────────
  const [cursorStack, setCursorStack] = createSignal<number[]>([]);
  const getLastCursor = () => cursorStack().at(-1);
  const messages = createMemo(() => getMessages({ before: getLastCursor() }));
  const logFiles = useLogFilesContext();
  const servers = useServerContext();

  // ── Derived state ────────────────────────
  const handleOlder = () => {
    const nextCursor = messages().nextCursor;
    if (nextCursor === null) return; // already on the last page
    setCursorStack((prev) => [...prev, nextCursor]);
  };
  const handleNewer = () => {
    setCursorStack((prev) => prev.slice(0, -1));
  };

  return (
    <>
      <h1 class="text-xl font-semibold text-ink">Logs</h1>
      <div class="mt-6">
        <MessagesTable
          messages={messages().messages}
          nextCursor={messages().nextCursor}
          servers={servers()}
          logFiles={logFiles()}
        />
        <Pagination
          hasNewer={cursorStack().length > 0}
          hasOlder={messages().nextCursor !== null}
          handleNewer={handleNewer}
          handleOlder={handleOlder}
        />
      </div>
    </>
  );
}
