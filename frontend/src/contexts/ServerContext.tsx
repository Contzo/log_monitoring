import { getServers, type ServerRecord } from "../data/server";
import { type Accessor, createContext, createMemo, type ParentProps, useContext } from "solid-js";

const ServerContext = createContext<Accessor<ServerRecord>>();

export function ServerProvider(props: ParentProps) {
  const serverRecord = createMemo(() => getServers());

  return <ServerContext value={serverRecord}>{props.children}</ServerContext>;
}

export function useServerContext() {
  return useContext(ServerContext);
}
