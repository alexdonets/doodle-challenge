import { Suspense } from "react";
import { PollListSkeleton } from "@/components/PollList";
import { Polls } from "@/components/Polls";
import { PollsErrorBoundary } from "@/components/PollsErrorBoundary";
import { UpgradeButton } from "@/components/UpgradeButton";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">My Doodles</h1>
        <UpgradeButton />
      </header>
      <PollsErrorBoundary>
        <Suspense fallback={<PollListSkeleton />}>
          <Polls />
        </Suspense>
      </PollsErrorBoundary>
    </main>
  );
}
