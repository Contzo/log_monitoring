import { query } from "@solidjs/router";
import { redirect } from "@solidjs/web";
import { type Accessor, createContext, createMemo, type ParentProps, useContext } from "solid-js";

interface User {
  id: number;
  username: string;
  admin: boolean;
}

export const getCurrentUser = query(async (): Promise<User> => {
  const response = await fetch("/api/auth/whoAmI");
  if (response.status === 401) throw redirect("/login");
  if (!response.ok) throw new Error("Could not reach the server. Try again.");
  return response.json();
}, "currentUser");

// For the login page: sends users who are already signed in to the logs.
// Any other answer (401, backend down) lets the form show.
export const checkGuest = query(async () => {
  const response = await fetch("/api/auth/whoAmI").catch(() => null);
  if (response?.ok) throw redirect("/logs");
  return true;
}, "guest");

const UserContext = createContext<Accessor<User>>();

export function UserProvider(props: ParentProps) {
  const user = createMemo(() => getCurrentUser());

  return <UserContext value={user}>{props.children}</UserContext>;
}

export function useUserContext() {
  return useContext(UserContext);
}
