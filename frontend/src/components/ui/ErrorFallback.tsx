import ErrorBanner from "./ErrorBanner";
import SecondaryButton from "./SecondaryButton";

interface ErrorFallbackProps {
  error: unknown;
  onRetry: () => void;
}

export default function ErrorFallback(props: ErrorFallbackProps) {
  return (
    <div class="flex flex-col items-start gap-4">
      <ErrorBanner role="alert">
        {props.error instanceof Error ? props.error.message : "Something went wrong."}
      </ErrorBanner>
      <SecondaryButton type="button" onClick={() => props.onRetry()}>
        Try again
      </SecondaryButton>
    </div>
  );
}
