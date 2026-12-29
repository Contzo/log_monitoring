import { getLogFiles, type LogFileRecord } from "../data/log_files";
import { type Accessor, createContext, createMemo, type ParentProps, useContext } from "solid-js";

const LogFileContext = createContext<Accessor<LogFileRecord>>();

export function LogFileProvider(props: ParentProps) {
  const logFileRecord = createMemo(() => getLogFiles());

  return <LogFileContext value={logFileRecord}>{props.children}</LogFileContext>;
}

export function useLogFilesContext() {
  return useContext(LogFileContext);
}
