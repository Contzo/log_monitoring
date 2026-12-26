import { ComponentProps } from "@solidjs/web";

type SecondaryButtonProps = Omit<ComponentProps<"button">, "class">;

export default function SecondaryButton(props: SecondaryButtonProps) {
  return (
    <button
      {...props}
      class="h-8 shrink-0 rounded-md border border-line-control bg-surface px-3 text-control font-medium text-ink enabled:hover:bg-hover focus-visible:outline-2
  focus-visible:outline-offset-1 focus-visible:outline-accent disabled:border-line disabled:bg-page disabled:text-ink-disabled"
    />
  );
}
