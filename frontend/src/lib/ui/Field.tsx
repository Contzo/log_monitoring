import { ComponentProps } from "@solidjs/web";
import { createContext, createUniqueId, omit, Show, useContext, type ParentProps } from "solid-js";

const FieldContext = createContext<{ id: string }>();
type FieldLabelProps = Omit<ComponentProps<"label">, "for"> & { required?: boolean };

export function Field(props: ParentProps) {
  const id = createUniqueId();
  return <FieldContext value={{ id }}>{props.children}</FieldContext>;
}

export function FieldLabel(props: FieldLabelProps) {
  const rest = omit(props, "children", "required");
  const { id } = useContext(FieldContext);
  return (
    <label {...rest} for={id}>
      {props.children}
      <Show when={props.required}>
        <span aria-hidden="true">*</span>
      </Show>
    </label>
  );
}

export function FieldInput(props: ComponentProps<"input">) {
  const { id } = useContext(FieldContext);
  return <input {...props} id={id} />;
}
