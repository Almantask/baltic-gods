"use client";

import { Suspense, lazy, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import clsx from "clsx";

const SacredMap = lazy(() =>
  import("@/components/SacredMap").then((module) => ({ default: module.SacredMap })),
);
const CoordinatePickerMap = lazy(() =>
  import("@/components/CoordinatePickerMap").then((module) => ({ default: module.CoordinatePickerMap })),
);

/** Start loading this far before the map scrolls into view. */
const LOAD_MARGIN = "600px";

/** Holds the map's place and downloads MapLibre only once the reader gets close to it. */
function LoadWhenNear({ className, children }: { className: string; children: ReactNode }) {
  const placeholderRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const placeholder = placeholderRef.current;
    if (!placeholder) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true);
      },
      { rootMargin: LOAD_MARGIN },
    );
    observer.observe(placeholder);
    return () => observer.disconnect();
  }, []);

  const placeholder = (
    <div
      ref={placeholderRef}
      className={clsx("flex items-center justify-center border shadow-2xl", className)}
    >
      <span className="text-sm tracking-wide text-[var(--sand-muted)]">Loading map…</span>
    </div>
  );

  return near ? <Suspense fallback={placeholder}>{children}</Suspense> : placeholder;
}

export function LazySacredMap(props: ComponentProps<typeof SacredMap>) {
  return (
    <LoadWhenNear
      className={clsx("rounded-xl border-[var(--border-warm)] bg-[#0a1230]", props.compact ? "h-80" : "h-[540px]")}
    >
      <SacredMap {...props} />
    </LoadWhenNear>
  );
}

export function LazyCoordinatePickerMap(props: ComponentProps<typeof CoordinatePickerMap>) {
  return (
    <LoadWhenNear className="h-[300px] rounded-2xl border-white/10 bg-[#0a1230]">
      <CoordinatePickerMap {...props} />
    </LoadWhenNear>
  );
}
