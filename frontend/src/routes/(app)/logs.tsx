import { RouteProps } from "@solidjs/router";
import { type Router } from "../../router";
import MessagesTable from "../../components/logs/MessagesTable";
import { staticMessages } from "../../data/staticMessages";

export default function Logs(props: RouteProps<typeof Router.paths.logs>) {
  return (
    <>
      <h1 class="text-xl font-semibold text-ink">Logs</h1>
      <div class="mt-6">
        <MessagesTable messages={staticMessages} />
      </div>
    </>
  );
}
