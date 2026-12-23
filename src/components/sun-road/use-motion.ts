"use client";

import { useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia?.(QUERY);
  query?.addEventListener("change", onChange);
  return () => query?.removeEventListener("change", onChange);
}

const prefersReduced = () => window.matchMedia?.(QUERY).matches ?? true;

/** Ambient motion: follows the system setting until the reader chooses. */
export function useMotion(): [boolean, () => void] {
  // Still on the server, so nothing moves before the preference is known.
  const reduced = useSyncExternalStore(subscribe, prefersReduced, () => true);
  const [choice, setChoice] = useState<boolean | null>(null);
  const motion = choice ?? !reduced;
  return [motion, () => setChoice(!motion)];
}
