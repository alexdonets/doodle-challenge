import { act, render, screen } from "@testing-library/react";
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

  expect(fetchMock).toHaveBeenCalledWith("/api/experiment-version?visitorId=visitor");
});

test("still shows the button when the backend returns an error", async () => {
  fetchMock.mockResolvedValue({ ok: false, status: 500 });

  render(<UpgradeButton />);

  expect(await screen.findByRole("button", { name: "Upgrade" })).toBeInTheDocument();
});

test("still shows the button when the browser blocks localStorage", async () => {
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("Blocked");
  });

  render(<UpgradeButton />);

  expect(await screen.findByRole("button", { name: "Upgrade" })).toBeInTheDocument();
  expect(fetchMock).not.toHaveBeenCalled();
});
