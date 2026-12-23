import { fetchVersion } from "./experiment";

test("fails when the backend returns an error", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({ error: "Oops" }) });

  await expect(fetchVersion("visitor")).rejects.toThrow("500");
});
