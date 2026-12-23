export type Version = "A" | "B";

export async function fetchVersion(visitorId: string): Promise<Version> {
  const response = await fetch(`/api/experiment-version?visitorId=${encodeURIComponent(visitorId)}`);
  if (!response.ok) {
    throw new Error(`Loading the version failed with status ${response.status}`);
  }

  const body: { version: Version } = await response.json();
  return body.version;
}

export async function track(visitorId: string, event: "SEEN" | "CLICKED"): Promise<void> {
  try {
    await fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId, event }),
      // Finishes the request even if the visitor leaves the page
      keepalive: true,
    });
  } catch {
    // A lost event must not break the page
  }
}
