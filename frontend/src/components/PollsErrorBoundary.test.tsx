import { fireEvent, render, screen } from "@testing-library/react";
import { AppRouterContext, type AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { PollsErrorBoundary } from "./PollsErrorBoundary";

test("shows an error and loads the polls again on retry", () => {
  // React logs every error that a boundary catches
  jest.spyOn(console, "error").mockImplementation(() => {});
  let backendIsDown = true;
  // The backend works again when the visitor retries
  const refresh = jest.fn(() => {
    backendIsDown = false;
  });

  function Polls() {
    if (backendIsDown) {
      throw new Error("Backend is down");
    }
    return <p>Ski trip</p>;
  }

  render(
    <AppRouterContext value={{ refresh } as unknown as AppRouterInstance}>
      <PollsErrorBoundary>
        <Polls />
      </PollsErrorBoundary>
    </AppRouterContext>,
  );
  expect(screen.getByRole("alert")).toHaveTextContent("We could not load your polls.");

  fireEvent.click(screen.getByRole("button", { name: "Try again" }));

  expect(refresh).toHaveBeenCalledTimes(1);
  expect(screen.getByText("Ski trip")).toBeInTheDocument();
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
