import { query } from "@solidjs/router";
import { apiGet } from "../lib/apiGet";
/** A message as the API sends it (backend: MessageDto). */
export interface Message {
  id: number;
  text: string;
  logFileId: number;
  createdAt: string; // a Date in the backend, an ISO string (UTC) in the JSON
}

export interface MessageEnvelope {
  messages: Message[];
  nextCursor: number | null;
}

export interface MessagesQueryParams {
  before?: number;
}

export const getMessages = query(async ({ before }: MessagesQueryParams) => {
  const params = new URLSearchParams();
  if (before !== undefined) params.set("before", String(before));

  return apiGet<MessageEnvelope>(`/messages?${params}`, "Could not load messages. Try again.");
}, "messages");
