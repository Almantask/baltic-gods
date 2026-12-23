'use client';

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { filterDeities, filterFestivals, filterStories, searchLocations } from "@/lib/search";
import { useTranslation } from "@/lib/i18n";
import { AuseklisMark } from "@/components/BalticMotifs";

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const { language, strings } = useTranslation();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const trimmed = query.trim();

  const deityResults = useMemo(
    () => (trimmed ? filterDeities({ query: trimmed }).slice(0, 5) : []),
    [trimmed],
  );
  const storyResults = useMemo(
    () => (trimmed ? filterStories(trimmed).slice(0, 4) : []),
    [trimmed],
  );
  const festivalResults = useMemo(
    () => (trimmed ? filterFestivals(trimmed).slice(0, 4) : []),
    [trimmed],
  );
  const locationResults = useMemo(
    () => (trimmed ? searchLocations(trimmed, language).slice(0, 4) : []),
    [trimmed, language],
  );

  if (!open) return null;

  const hasResults =
    deityResults.length > 0 ||
    storyResults.length > 0 ||
    festivalResults.length > 0 ||
    locationResults.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={strings.search.modalTitle}
      onClick={onClose}
    >
      <div
        className="glass w-full max-w-2xl overflow-hidden rounded-xl border border-amber-200/25 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-warm)] px-4 py-3.5">
          <AuseklisMark className="h-4 w-4 shrink-0 text-amber-200/75" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={strings.search.globalPlaceholder}
            className="w-full bg-transparent text-base text-amber-50 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--border-warm)] px-2 py-0.5 text-xs text-zinc-400 transition hover:border-amber-200/40 hover:text-amber-100"
          >
            ESC
          </button>
        </div>

        <div className="custom-scrollbar max-h-[62vh] overflow-y-auto p-4">
          {!trimmed ? (
            <p className="py-6 text-center text-sm text-[var(--sand-muted)]">
              {strings.search.emptyPrompt}
            </p>
          ) : !hasResults ? (
            <p className="py-6 text-center text-sm text-zinc-400">
              {strings.search.noDeities}
            </p>
          ) : (
            <div className="space-y-5">
              {deityResults.length > 0 && (
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.22em] text-amber-200/80">
                    {strings.search.deities}
                  </p>
                  <div className="space-y-1.5">
                    {deityResults.map((entry) => (
                      <Link
                        key={entry.meta.slug}
                        href={`/pantheon/${entry.meta.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between gap-3 rounded-lg border border-transparent bg-white/[0.03] px-3 py-2.5 text-sm transition hover:border-amber-200/35 hover:bg-amber-200/[0.06]"
                      >
                        <div>
                          <p className="font-serif font-semibold text-amber-50">
                            {entry.meta.name}
                          </p>
                          <p className="text-xs italic text-[var(--sand-muted)]">
                            {entry.meta.epithet[language]}
                          </p>
                        </div>
                        <span className="text-xs uppercase tracking-wider text-amber-200/70">
                          {entry.meta.domain}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {storyResults.length > 0 && (
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.22em] text-amber-200/80">
                    {strings.nav.stories}
                  </p>
                  <div className="space-y-1.5">
                    {storyResults.map((entry) => (
                      <Link
                        key={entry.meta.slug}
                        href={`/stories/${entry.meta.slug}`}
                        onClick={onClose}
                        className="block rounded-lg border border-transparent bg-white/[0.03] px-3 py-2.5 text-sm transition hover:border-amber-200/35 hover:bg-amber-200/[0.06]"
                      >
                        <p className="font-serif font-semibold text-amber-50">
                          {entry.meta.title[language]}
                        </p>
                        <p className="line-clamp-1 text-xs text-[var(--sand-muted)]">
                          {entry.meta.summary[language]}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {festivalResults.length > 0 && (
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.22em] text-amber-200/80">
                    {strings.nav.festivals}
                  </p>
                  <div className="space-y-1.5">
                    {festivalResults.map((entry) => (
                      <Link
                        key={entry.meta.slug}
                        href={`/festivals/${entry.meta.slug}`}
                        onClick={onClose}
                        className="block rounded-lg border border-transparent bg-white/[0.03] px-3 py-2.5 text-sm transition hover:border-amber-200/35 hover:bg-amber-200/[0.06]"
                      >
                        <p className="font-serif font-semibold text-amber-50">
                          {entry.meta.name[language]}
                        </p>
                        <p className="line-clamp-1 text-xs text-[var(--sand-muted)]">
                          {entry.meta.date[language]}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {locationResults.length > 0 && (
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.22em] text-amber-200/80">
                    {strings.search.locations}
                  </p>
                  <div className="space-y-1.5">
                    {locationResults.map((loc) => (
                      <Link
                        key={loc.id}
                        href={`/locations/${loc.id}`}
                        onClick={onClose}
                        className="flex items-center justify-between gap-3 rounded-lg border border-transparent bg-white/[0.03] px-3 py-2.5 text-sm transition hover:border-amber-200/35 hover:bg-amber-200/[0.06]"
                      >
                        <div>
                          <p className="font-serif font-semibold text-amber-50">
                            {loc.name}
                          </p>
                          <p className="text-xs text-[var(--sand-muted)]">
                            {strings.location.regions[loc.region] ?? loc.region} ·{" "}
                            {strings.map.categories[loc.siteType] ?? loc.siteType}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
