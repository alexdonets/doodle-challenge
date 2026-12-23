import { fetchVersion, track } from "./experiment";

test("fails when the backend returns an error", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({ error: "Oops" }) });

  await expect(fetchVersion("visitor")).rejects.toThrow("500");
});

test("ignores a tracking request that fails", async () => {
  global.fetch = jest.fn().mockRejectedValue(new TypeError("Failed to fetch"));

  await expect(track("visitor", "SEEN")).resolves.toBeUndefined();
});
