import { act, fireEvent, render, screen } from "@testing-library/react";
import { UpgradeButton } from "./UpgradeButton";

const fetchMock = jest.fn();

beforeEach(() => {
  localStorage.clear();
  fetchMock.mockReset();
  global.fetch = fetchMock;
});

afterEach(() => {
  jest.restoreAllMocks();
});

function trackedEvents() {
  return fetchMock.mock.calls
    .filter(([url]) => url === "/api/track")
    .map(([, options]) => JSON.parse(options.body));
}

test("shows the button only after the version has loaded", async () => {
  let respond: (response: unknown) => void = () => {};
  fetchMock.mockReturnValue(new Promise((resolve) => (respond = resolve)));

  render(<UpgradeButton />);
  expect(screen.queryByRole("button")).not.toBeInTheDocument();

  await act(async () => respond({ ok: true, json: async () => ({ version: "A" }) }));
  expect(screen.getByRole("button")).toBeInTheDocument();
});

test.each([
  ["A", "Upgrade"],
  ["B", "Go ad-free"],
])("shows version %s as \"%s\"", async (version, label) => {
  fetchMock.mockResolvedValue({ ok: true, json: async () => ({ version }) });

  render(<UpgradeButton />);

  expect(await screen.findByRole("button")).toHaveAccessibleName(label);
});

test("asks for the version of the saved visitor", async () => {
  localStorage.setItem("visitorId", "visitor");
  fetchMock.mockResolvedValue({ ok: true, json: async () => ({ version: "A" }) });

  render(<UpgradeButton />);
  await screen.findByRole("button");

  expect(fetchMock).toHaveBeenCalledWith("/api/experiment-version?visitorId=visitor", {
    signal: expect.any(AbortSignal),
  });
});

test("records once that the visitor saw the button", async () => {
  localStorage.setItem("visitorId", "visitor");
  fetchMock.mockResolvedValue({ ok: true, json: async () => ({ version: "B" }) });

  const { rerender } = render(<UpgradeButton />);
  await screen.findByRole("button");
  rerender(<UpgradeButton />);

  expect(trackedEvents()).toEqual([{ visitorId: "visitor", event: "SEEN" }]);
});

test("records a click", async () => {
  localStorage.setItem("visitorId", "visitor");
  fetchMock.mockResolvedValue({ ok: true, json: async () => ({ version: "B" }) });

  render(<UpgradeButton />);
  fireEvent.click(await screen.findByRole("button"));

  expect(trackedEvents()).toContainEqual({ visitorId: "visitor", event: "CLICKED" });
});

test("keeps the version when the backend no longer knows the visitor", async () => {
  fetchMock.mockResolvedValueOnce({ ok: true, json: async () => ({ version: "B" }) });
  fetchMock.mockResolvedValue({ ok: false, status: 404 });

  render(<UpgradeButton />);
  const button = await screen.findByRole("button");
  await act(async () => fireEvent.click(button));

  expect(screen.getByRole("button", { name: "Go ad-free" })).toBeInTheDocument();
  const versionRequests = fetchMock.mock.calls.filter(([url]) => url.startsWith("/api/experiment-version"));
  expect(versionRequests).toHaveLength(1);
});

test("shows version A but tracks nothing when the backend returns an error", async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 500 });

  render(<UpgradeButton />);
  fireEvent.click(await screen.findByRole("button", { name: "Upgrade" }));

  expect(trackedEvents()).toEqual([]);
});

test("shows version A but tracks nothing when the browser blocks localStorage", async () => {
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("Blocked");
  });

  render(<UpgradeButton />);
  fireEvent.click(await screen.findByRole("button", { name: "Upgrade" }));

  expect(fetchMock).not.toHaveBeenCalled();
});
