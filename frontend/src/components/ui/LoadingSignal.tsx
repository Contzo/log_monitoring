// A satellite sending a signal down to a ground dish.
export default function LoadingSignal() {
  return (
    <div role="status" class="flex animate-appear flex-col items-center gap-2 text-xs font-medium text-ink-secondary">
      <svg class="size-16" viewBox="0 0 64 64" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        {/* Drawn pointing straight down, then turned 45° towards the dish */}
        <g transform="translate(46 18) rotate(45)">
          <g class="fill-selected stroke-ink-secondary">
            <path d="M-7 0h3M4 0h3" />
            <rect x="-17" y="-4" width="10" height="8" rx="1" />
            <rect x="7" y="-4" width="10" height="8" rx="1" />
            <rect x="-4" y="-6" width="8" height="12" rx="1.5" />
          </g>
          <g class="stroke-accent">
            <path class="animate-signal" d="M-5.8 13.9A9 9 0 0 0 5.8 13.9" />
            <path class="animate-signal [animation-delay:200ms]" d="M-10.9 20A17 17 0 0 0 10.9 20" />
            <path class="animate-signal [animation-delay:400ms]" d="M-16.1 26.2A25 25 0 0 0 16.1 26.2" />
          </g>
          <path class="fill-selected stroke-ink-secondary" d="M-9 41Q0 54 9 41Z" />
        </g>
        <path class="stroke-ink-secondary" d="M13 53L9 61M13 53L18 61M6 61H21" />
      </svg>
      Loading…
    </div>
  );
}
