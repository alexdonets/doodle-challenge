import type { Poll } from "@/lib/polls";

// Shared with the skeleton, so the page does not jump
const GRID = "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3";
const CARD = "flex min-h-33 flex-col justify-between gap-3 rounded-lg border border-card-border bg-white p-5";

// In UTC, so the date does not depend on the time zone of the server
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

export function PollList({ polls }: { polls: Poll[] }) {
  return (
    <ul className={GRID}>
      {polls.map((poll) => (
        <li key={poll.id} className={CARD}>
          <h2
            // Arabic titles start on the right
            dir="auto"
            className="text-lg font-semibold wrap-break-word text-brand"
          >
            {poll.title}
          </h2>
          <p className="text-sm text-gray-600">
            Created{" "}
            <time dateTime={new Date(poll.initiated).toISOString()}>{dateFormat.format(poll.initiated)}</time>
          </p>
        </li>
      ))}
    </ul>
  );
}

export function PollListSkeleton() {
  return (
    <div aria-hidden="true" className={GRID}>
      {Array.from({ length: 9 }, (_, index) => (
        <div key={index} className={CARD}>
          <div className="h-5 w-3/4 rounded bg-gray-200 motion-safe:animate-pulse" />
          <div className="h-4 w-1/3 rounded bg-gray-200 motion-safe:animate-pulse" />
        </div>
      ))}
    </div>
  );
}
