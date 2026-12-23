"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * Next's link, prefetching when the reader points at or focuses it instead of
 * whenever it scrolls into view: the archive lists show well over a hundred at once.
 */
export function Link({ onPointerEnter, onFocus, ...props }: ComponentProps<typeof NextLink>) {
  const [wanted, setWanted] = useState(false);
  return (
    <NextLink
      {...props}
      prefetch={wanted ? null : false}
      onPointerEnter={(event) => {
        setWanted(true);
        onPointerEnter?.(event);
      }}
      onFocus={(event) => {
        setWanted(true);
        onFocus?.(event);
      }}
    />
  );
}
