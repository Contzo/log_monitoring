import { ComponentProps } from "@solidjs/web";
import { createSignal, onSettled } from "solid-js";

type MesasageCellProps = ComponentProps<"span"> & { text: string };
export default function MessageCell(props: MesasageCellProps) {
  // ── Signals and sate ─────────────────────
  const [isTruncated, setIsTruncated] = createSignal<boolean>(false);
  const [isExpanded, setIsExpanded] = createSignal<boolean>(false);
  let span!: HTMLSpanElement;

  // ── Effects ──────────────────────────────
  onSettled(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const scrollWidth = entry.target.scrollWidth;
        const clientWidth = entry.target.clientWidth;
        if (isExpanded()) return;
        setIsTruncated(scrollWidth > clientWidth);
      }
    });
    resizeObserver.observe(span);
    return () => resizeObserver.disconnect();
  });

  return (
    <div role="cell" class="flex gap-2">
      <span
        class={[
          "min-w-0 flex-1 font-mono text-xs/5",
          isExpanded() ? "whitespace-pre-wrap wrap-anywhere" : "truncate",
        ]}
        title={props.text}
        ref={(element) => (span = element)}
      >
        {props.text}
      </span>
      <button
        type="button"
        aria-expanded={isExpanded() ? "true" : "false"}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        class={[
          "shrink-0 text-xs/5 font-medium text-accent focus-visible:outline-2 focus-visible:outline-accent",
          !isTruncated() && !isExpanded() && "invisible",
        ]}
      >
        {isExpanded() ? "Less" : "More"}
      </button>
    </div>
  );
}
