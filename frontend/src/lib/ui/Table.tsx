import { For, createContext, omit, useContext } from "solid-js";
import type { ComponentProps, JSX } from "@solidjs/web";

// role and style are left out because the table components set them
type DivProps = Omit<ComponentProps<"div">, "role" | "style">;
type FixedSize = `${number}px` | `${number}rem`;
type FlexSize = `${number}fr`;
type MinMaxSize = `minmax(${FixedSize | "0"}, ${FixedSize | FlexSize})`;
type ColumnSize = FixedSize | FlexSize | MinMaxSize;
type TableProps = DivProps & { columns: readonly ColumnSize[] };
type BodyProps<T> = Omit<DivProps, "children"> & {
  data: readonly T[] | undefined;
  render: (item: T) => JSX.Element;
  empty?: JSX.Element;
};

const TableContext = createContext<string>();

function Table(props: TableProps) {
  const rest = omit(props, "columns", "children");
  return (
    <TableContext value={props.columns.join(" ")}>
      <div {...rest} role="table">
        {props.children}
      </div>
    </TableContext>
  );
}

function Row(props: DivProps) {
  const rest = omit(props, "class", "children");
  const columns = useContext(TableContext);
  return (
    <div
      {...rest}
      role="row"
      style={{ "grid-template-columns": columns }}
      class={["grid", props.class]}
    >
      {props.children}
    </div>
  );
}

function Header(props: DivProps) {
  return <Row {...props} />;
}

function Footer(props: DivProps) {
  const rest = omit(props, "class", "children");
  return (
    <div {...rest} class={["empty:hidden", props.class]}>
      {props.children}
    </div>
  );
}

function Body<T>(props: BodyProps<T>) {
  const rest = omit(props, "data", "render", "empty");
  return (
    <div {...rest} role="rowgroup">
      <For
        each={props.data}
        fallback={
          <div role="row">
            <div role="cell">{props.empty ?? "No data to show"}</div>
          </div>
        }
      >
        {(item) => props.render(item)}
      </For>
    </div>
  );
}

Table.Row = Row;
Table.Header = Header;
Table.Footer = Footer;
Table.Body = Body;

export default Table;
