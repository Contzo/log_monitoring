import { ComponentProps } from "@solidjs/web";
import { Field, FieldInput, FieldLabel } from "../../lib/ui/Field";
import { omit } from "solid-js";

type TextFieldProps = Omit<ComponentProps<"input">, "class" | "id"> & { labelText: string };
export default function TextField(props: TextFieldProps) {
  const htmlProps = omit(props, "labelText");

  return (
    <Field>
      <div class="flex flex-col gap-1">
        <FieldLabel class="text-xs font-medium text-ink-secondary">{props.labelText}</FieldLabel>
        <FieldInput
          type="text"
          {...htmlProps}
          class="h-8 rounded-md border border-line-control bg-surface px-2 text-control hover:border-ink-disabled focus-visible:outline-2
  focus-visible:outline-offset-1 focus-visible:outline-accent shadow-sm"
        />
      </div>
    </Field>
  );
}
