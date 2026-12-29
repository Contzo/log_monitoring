import { query } from "@solidjs/router";
import { redirect } from "@solidjs/web";
import { ApiError } from "../lib/ApiError";
import { apiGet } from "../lib/apiGet";

export interface User {
  id: number;
  username: string;
  admin: boolean;
}

export const getCurrentUser = query(
  () => apiGet<User>("/auth/whoAmI", "Could not load your account. Try again."),
  "currentUser",
);

// For the login page: sends users who are already signed in to the logs.
// Any other answer (401, backend down) lets the form show.
export const checkGuest = query(async () => {
  const response = await fetch("/api/auth/whoAmI").catch(() => null);
  if (response?.ok) throw redirect("/logs");
  return true;
}, "guest");

// Not a query: queries are cached, and this must send a request every time.
export async function signOut() {
  const response = await fetch("/api/auth/signout", { method: "POST" });
  if (!response.ok && response.status !== 401) {
    throw new ApiError("Could not sign out. Try again.", response.status);
  }
}
