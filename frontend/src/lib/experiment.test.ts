import { fetchVersion, track } from "./experiment";

test("fails when the backend returns an error", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({ error: "Oops" }) });

  await expect(fetchVersion("visitor")).rejects.toThrow("500");
});

test("sends an event in the format the backend expects", async () => {
  const fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 204 });
  global.fetch = fetchMock;

  await track("visitor", "CLICKED");

  expect(fetchMock).toHaveBeenCalledWith("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ visitorId: "visitor", event: "CLICKED" }),
    keepalive: true,
  });
});

test("ignores a tracking request that fails", async () => {
  global.fetch = jest.fn().mockRejectedValue(new TypeError("Failed to fetch"));

  await expect(track("visitor", "SEEN")).resolves.toBeUndefined();
});
