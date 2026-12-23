"use client";

import { catchError, type ErrorInfo } from "next/error";

function PollsError(props: object, { retry }: ErrorInfo) {
  return (
    <div role="alert" className="rounded-lg border border-card-border bg-white p-6 text-center">
      <p>We could not load your polls.</p>
      <button
        type="button"
        onClick={retry}
        className="mt-4 h-11 cursor-pointer rounded-full border border-brand px-6 font-semibold text-brand hover:bg-page"
      >
        Try again
      </button>
    </div>
  );
}

export const PollsErrorBoundary = catchError(PollsError);
