'use client';

import { useEffect, useRef } from "react";

export interface TocHeading {
  id: string;
  text: string;
}

interface DeityLoreBodyProps {
  children: React.ReactNode;
  factCheckLabel: string;
  contentKey: string;
  onHeadingsReady?: (headings: TocHeading[]) => void;
}

const FACT_CHECK_HEADING = /(?:^6\.|fact-check|navigation brief|faktų tikrinim|faktu pārbaud|akademinė patikra)/i;

function slugifyHeading(text: string, index: number): string {
  const base = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return base ? `section-${base}` : `section-${index + 1}`;
}

/**
 * Renders deity MDX content inside `.editorial-prose`, assigns anchor IDs to
 * `<h2>` headings for the sticky sidebar table of contents, and folds the
 * trailing "6. Academic Fact-Check & Navigation Brief" section into a tidy
 * collapsed `<details>` archival disclosure panel.
 */
export function DeityLoreBody({
  children,
  factCheckLabel,
  contentKey,
  onHeadingsReady,
}: DeityLoreBodyProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const processDom = () => {
      // Unwrap any previously created disclosure before re-processing
      const existingDetails = root.querySelector("details[data-fact-check='true']");
      if (existingDetails) {
        const summary = existingDetails.querySelector("summary");
        if (summary) summary.remove();
        while (existingDetails.firstChild) {
          root.insertBefore(existingDetails.firstChild, existingDetails);
        }
        existingDetails.remove();
      }

      const h2Elements = Array.from(root.querySelectorAll("h2"));
      const toc: TocHeading[] = [];
      let factCheckHeading: HTMLHeadingElement | null = null;

      h2Elements.forEach((heading, idx) => {
        const text = heading.textContent?.trim() ?? "";
        if (!text) return;
        const id = slugifyHeading(text, idx);
        heading.id = id;
        heading.style.scrollMarginTop = "6.5rem";

        if (!factCheckHeading && FACT_CHECK_HEADING.test(text)) {
          factCheckHeading = heading;
        } else {
          toc.push({ id, text });
        }
      });

      if (factCheckHeading) {
        const headingEl = factCheckHeading as HTMLHeadingElement;
        const details = document.createElement("details");
        details.dataset.factCheck = "true";
        details.className =
          "mt-8 rounded-lg border border-[var(--border-warm)] bg-black/30 px-4 py-3 text-sm text-zinc-300";

        const summary = document.createElement("summary");
        summary.className =
          "cursor-pointer select-none font-serif text-sm font-semibold tracking-wide text-amber-200/90 transition hover:text-amber-100";
        summary.textContent = factCheckLabel;
        details.appendChild(summary);

        const bodyWrap = document.createElement("div");
        bodyWrap.className = "mt-3 border-t border-[var(--border-warm)] pt-3 text-xs leading-relaxed text-zinc-300";
        details.appendChild(bodyWrap);

        const parent = headingEl.parentNode;
        if (parent) {
          parent.insertBefore(details, headingEl);
          let cursor: ChildNode | null = headingEl;
          while (cursor) {
            const next: ChildNode | null = cursor.nextSibling;
            bodyWrap.appendChild(cursor);
            cursor = next;
          }
          headingEl.className = "sr-only";
        }
      }

      onHeadingsReady?.(toc);
    };

    processDom();
    const observer = new MutationObserver(() => {
      observer.disconnect();
      processDom();
      observer.observe(root, { childList: true, subtree: false });
    });
    observer.observe(root, { childList: true, subtree: false });

    return () => observer.disconnect();
  }, [contentKey, factCheckLabel, onHeadingsReady]);

  // The effect above moves React-rendered MDX nodes into a <details> element.
  // Keying the container by contentKey makes React replace the whole container
  // on a language/page change instead of removing those moved children one by
  // one (which throws "removeChild … not a child of this node").
  return (
    <div key={contentKey} ref={containerRef} className="editorial-prose mt-4">
      {children}
    </div>
  );
}
