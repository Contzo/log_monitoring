import { query } from "@solidjs/router";
/** A message as the API sends it (backend: MessageDto). */
export interface Message {
  id: number;
  text: string;
  logFileId: number;
  createdAt: string; // a Date in the backend, an ISO string (UTC) in the JSON
}

export interface MesasageEnvelope {
  messages: Message[];
  nextCursor: number | null;
}

export const getMessages = query(async () => {
  const response = await fetch(`/api/messages`);
  return (await response.json()) as MesasageEnvelope;
}, "messages");
