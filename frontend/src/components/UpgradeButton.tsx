"use client";

import { useEffect, useState } from "react";
import { fetchVersion, track, type Version } from "@/lib/experiment";
import { getVisitorId } from "@/lib/visitorId";

// Only the text differs, so a difference in clicks comes from the text
const LABELS: Record<Version, string> = {
  A: "Upgrade",
  B: "Go ad-free",
};

export function UpgradeButton() {
  const [version, setVersion] = useState<Version | null>(null);
  // Stays null if the version fails to load, so nothing is tracked
  const [trackedVisitor, setTrackedVisitor] = useState<string | null>(null);

  useEffect(() => {
    async function loadVersion() {
      try {
        const visitorId = getVisitorId();
        setVersion(await fetchVersion(visitorId));
        setTrackedVisitor(visitorId);
      } catch {
        // Also happens when the browser blocks localStorage
        setVersion("A");
      }
    }

    loadVersion();
  }, []);

  // Runs after the button is on the page
  useEffect(() => {
    if (trackedVisitor) {
      track(trackedVisitor, "SEEN");
    }
  }, [trackedVisitor]);

  function handleClick() {
    if (trackedVisitor) {
      track(trackedVisitor, "CLICKED");
    }
  }

  if (version === null) {
    // Same height as the button, so the page does not jump
    return <div aria-hidden="true" className="h-11 w-28 shrink-0 rounded-full bg-gray-300 motion-safe:animate-pulse" />;
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="h-11 shrink-0 cursor-pointer rounded-full bg-brand px-6 font-semibold text-white hover:bg-brand-dark"
    >
      {LABELS[version]}
    </button>
  );
}
