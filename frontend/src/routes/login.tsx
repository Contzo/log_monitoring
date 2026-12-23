import { useNavigate } from "@solidjs/router";
import { createSignal, Show } from "solid-js";
import ErrorBanner from "../components/ErrorBanner";
import PrimaryButton from "../components/PrimaryButton";
import TextField from "../components/TextField";

interface LoginCredentials {
  username: string;
  password: string;
}

type FormSubmitEvent = SubmitEvent & { currentTarget: HTMLFormElement };

function getErrorMessage(status: number) {
  // The backend validates the password length first, so a short one gives a 400
  if (status === 400 || status === 401) return "Wrong username or password.";
  if (status === 429) return "Too many attempts. Try again in a minute.";
  return "Could not reach the server. Try again.";
}

export default function Login() {
  const navigate = useNavigate();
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
      const data = await response.json();
      console.log("response: ", data);
      navigate("/");
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setPending(false);
    }
  };
  return (
    <main class="flex items-center justify-center bg-page min-h-screen">
      <div class="w-90 rounded-md border border-line-control bg-surface p-6 flex  flex-col gap-4">
        <h1 class="text-center text-xl font-semibold">Log Monitor</h1>
        <Show when={error()}>
          <ErrorBanner>{error()}</ErrorBanner>
        </Show>
        <form class="flex flex-col gap-4" onSubmit={handleSubmit}>
          <TextField labelText="Username" type="text" name="username" />
          <TextField labelText="Password" type="password" name="password" />
          <PrimaryButton type="submit" disabled={pending()}>
            Sign in
          </PrimaryButton>
        </form>
      </div>
    </main>
  );
}
