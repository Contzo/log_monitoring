import { RouteProps } from "@solidjs/router";
import { type Router } from "../../router";
import MessagesTable from "../../components/logs/MessagesTable";
import { staticMessages } from "../../data/staticMessages";
import { createMemo } from "solid-js";
import { getMessages } from "../../data/message";

export default function Logs(props: RouteProps<typeof Router.paths.logs>) {
  const messages = createMemo(() => getMessages());
  return (
    <>
      <h1 class="text-xl font-semibold text-ink">Logs</h1>
      <div class="mt-6">
        <MessagesTable messages={messages().messages} />
      </div>
    </>
  );
}
