/** A message as the API sends it (backend: MessageDto). */
export interface Message {
  id: number;
  text: string;
  logFileId: number;
  createdAt: string; // a Date in the backend, an ISO string (UTC) in the JSON
}
