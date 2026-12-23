import { render, screen } from "@testing-library/react";
import { PollList } from "./PollList";

test("shows the title and date of each poll in the given order", () => {
  render(
    <PollList
      polls={[
        { id: "2", title: "Ski trip", initiated: Date.UTC(2017, 0, 27, 12) },
        { id: "1", title: "Football kickabout", initiated: Date.UTC(2016, 11, 3, 12) },
      ]}
    />,
  );

  const cards = screen.getAllByRole("listitem");
  expect(cards).toHaveLength(2);
  expect(cards[0]).toHaveTextContent("Ski trip");
  expect(cards[0]).toHaveTextContent("Created 27 Jan 2017");
  expect(cards[1]).toHaveTextContent("Football kickabout");
  expect(cards[1]).toHaveTextContent("Created 3 Dec 2016");
});

test("shows the date in UTC", () => {
  // Half an hour before midnight, already the next day in Berlin
  render(<PollList polls={[{ id: "1", title: "Late", initiated: Date.UTC(2017, 0, 27, 23, 30) }]} />);

  expect(screen.getByText("27 Jan 2017")).toBeInTheDocument();
});

test("lets the browser pick the text direction of a title", () => {
  render(<PollList polls={[{ id: "1", title: "رحلة قصيرة", initiated: 0 }]} />);

  expect(screen.getByRole("heading", { name: "رحلة قصيرة" })).toHaveAttribute("dir", "auto");
});
