import { ComponentProps } from "@solidjs/web";

type PrimaryButtonProps = Omit<ComponentProps<"button">, "class">;

export default function PrimaryButton(props: PrimaryButtonProps) {
  return (
    <button
      {...props}
      class="h-8 rounded-md border border-accent bg-accent px-3 text-control font-medium text-surface enabled:hover:bg-accent-hover focus-visible:outline-2
  focus-visible:outline-offset-1 focus-visible:outline-accent disabled:border-line disabled:bg-page disabled:text-ink-disabled"
    />
  );
}
