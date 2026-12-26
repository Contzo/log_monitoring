import { revalidate, useNavigate } from "@solidjs/router";
import { createMemo, createSignal, Show } from "solid-js";
import ErrorBanner from "../components/ui/ErrorBanner";
import PrimaryButton from "../components/ui/PrimaryButton";
import TextField from "../components/ui/TextField";
import Logo from "../components/ui/Logo";
import { paths } from "../router";
import { checkGuest, getCurrentUser } from "../contexts/UserContext";

interface LoginCredentials {
  username: string;
  password: string;
}

type FormSubmitEvent = SubmitEvent & { currentTarget: HTMLFormElement };

function getErrorMessage(status: number) {
  if (status === 400 || status === 401) return "Wrong username or password.";
  if (status === 429) return "Too many attempts. Try again in a minute.";
  if (status === 500) return "Could not reach the server. Try again.";
  return "Something went wrong";
}

export default function Login() {
  const navigate = useNavigate();
  const isGuest = createMemo(() => checkGuest());
  const [error, setError] = createSignal<string | null>(null);
  const [pending, setPending] = createSignal(false);

  const handleSubmit = async (event: FormSubmitEvent) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const credentials: LoginCredentials = {
      username: String(formData.get("username")),
      password: String(formData.get("password")),
    };

    setError(null);
    setPending(true);
    try {
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) {
        setError(getErrorMessage(response.status));
        return;
      }
      revalidate(getCurrentUser.key);
      navigate(paths.logs());
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setPending(false);
    }
  };
  return (
    <Show when={isGuest()}>
      <main class="flex items-center justify-center bg-page min-h-screen">
        <div class="w-90 rounded-md border border-line-control bg-surface p-6 flex  flex-col gap-4">
          <div class="flex gap-2 justify-center items-center">
            <Logo />
            <h1 class="text-center text-xl font-semibold">Log Monitor</h1>
          </div>
          <Show when={error()}>
            <ErrorBanner role="alert">{error()}</ErrorBanner>
          </Show>
          <form class="flex flex-col gap-4" onSubmit={handleSubmit} method="post">
            <TextField labelText="Username" type="text" name="username" />
            <TextField labelText="Password" type="password" name="password" />
            <PrimaryButton type="submit" disabled={pending()}>
              Sign in
            </PrimaryButton>
          </form>
        </div>
      </main>
    </Show>
  );
}
