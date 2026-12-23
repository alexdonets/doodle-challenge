// The same address as in next.config.ts, because the server needs a full URL
const POLLS_URL = "http://localhost:8080/api/polls";

export type Poll = {
  id: string;
  title: string;
  initiated: number;
};

export async function fetchPolls(): Promise<Poll[]> {
  // Without no-store, next build would load the polls and need the backend
  const response = await fetch(POLLS_URL, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (!response.ok) {
    throw new Error(`Loading the polls failed with status ${response.status}`);
  }

  return response.json();
}
