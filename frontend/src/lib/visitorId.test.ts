import { getVisitorId } from "./visitorId";

beforeEach(() => {
  localStorage.clear();
});

test("creates an id of 128 bits", () => {
  // 32 hex characters with 4 bits each
  expect(getVisitorId()).toMatch(/^[0-9a-f]{32}$/);
});

test("returns the same id every time", () => {
  expect(getVisitorId()).toBe(getVisitorId());
});

test("gives each browser its own id", () => {
  const firstBrowser = getVisitorId();
  localStorage.clear();
  const secondBrowser = getVisitorId();

  expect(secondBrowser).not.toBe(firstBrowser);
});
