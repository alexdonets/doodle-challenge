export type Version = "A" | "B";

export async function fetchVersion(visitorId: string): Promise<Version> {
  const response = await fetch(`/api/experiment-version?visitorId=${encodeURIComponent(visitorId)}`);
  if (!response.ok) {
    throw new Error(`Loading the version failed with status ${response.status}`);
  }

  const body: { version: Version } = await response.json();
  return body.version;
}
