import { redirect } from "@solidjs/web";
import { ApiError } from "./ApiError";

/**
 * GET `/api` + path and return the parsed JSON.
 * Call it only inside a `query`: the router handles the redirect thrown on a 401.
 */
export async function apiGet<T>(path: string, errorMessage: string): Promise<T> {
  const response = await fetch(`/api${path}`);
  if (response.status === 401) throw redirect("/login");
  if (!response.ok) throw new ApiError(errorMessage, response.status);
  return (await response.json()) as T;
}
