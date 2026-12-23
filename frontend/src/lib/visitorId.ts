const STORAGE_KEY = "visitorId";

export function getVisitorId(): string {
  const savedId = localStorage.getItem(STORAGE_KEY);
  if (savedId) {
    return savedId;
  }

  const newId = createVisitorId();
  localStorage.setItem(STORAGE_KEY, newId);
  return newId;
}

// 128 random bits as hex. crypto.randomUUID only works on https and localhost
function createVisitorId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}
