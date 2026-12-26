import { ComponentProps } from "@solidjs/web";
import { omit } from "solid-js";

export default function ErrorBanner(props: ComponentProps<"p">) {
  const htmlProps = omit(props, "children");
  return (
    <p
      class="text-control bg-danger-fill py-1.5 px-3 text-danger font-medium rounded-md flex items-center gap-2 "
      {...htmlProps}
    >
      <span>▲</span>
      {props.children}
    </p>
  );
}
