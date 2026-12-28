import { createContext, omit, type ParentProps } from "solid-js";
type TableProps = ParentProps<{ columns: string; class?: string }>;

const TableContext = createContext<string>();

function Table(props: TableProps) {
  return (
    <TableContext value={props.columns}>
      <div class={["border overflow-hidden rounded-md", props.class]}>{props.children}</div>
    </TableContext>
  );
}
