import { fetchPolls } from "./polls";

test("loads fresh polls and does not wait forever", async () => {
  const fetchMock = jest.fn().mockResolvedValue({ ok: true, json: async () => [] });
  global.fetch = fetchMock;

  await fetchPolls();

  expect(fetchMock).toHaveBeenCalledWith(expect.any(String), { cache: "no-store", signal: expect.any(AbortSignal) });
});

test("fails when the backend returns an error", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500, json: async () => ({ error: "Oops" }) });

  await expect(fetchPolls()).rejects.toThrow("500");
});
