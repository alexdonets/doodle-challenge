import { fetchPolls } from "@/lib/polls";
import { PollList } from "./PollList";

export async function Polls() {
  const polls = await fetchPolls();
  return <PollList polls={polls} />;
}
