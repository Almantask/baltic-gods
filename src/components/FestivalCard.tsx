"use client";

import Link from "next/link";
import type { FestivalMeta } from "@/types/content";
import { deityBySlug } from "@/content/deities";
import { useTranslation } from "@/lib/i18n";
import { AuseklisMark } from "@/components/BalticMotifs";

interface Props {
  festival: FestivalMeta;
  /** Compact variant for "Festivals" blocks on deity and location pages. */
  compact?: boolean;
}

export function FestivalCard({ festival, compact = false }: Props) {
  const { language, strings } = useTranslation();

  return (
    <Link
      href={`/festivals/${festival.slug}`}
      className="baltic-card group relative flex flex-col gap-3 overflow-hidden rounded-xl p-5 hover:-translate-y-0.5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity group-hover:opacity-100"
        style={{ background: `linear-gradient(to right, transparent, ${festival.accent}, transparent)` }}
      />

      <div className="flex items-center justify-between gap-2 text-xs text-[var(--sand-muted)]">
        <span className="truncate uppercase tracking-[0.16em]">
          {strings.festivals.traditions[festival.tradition]} ·{" "}
          {strings.festivals.seasons[festival.season]}
        </span>
        <AuseklisMark className="h-4 w-4 shrink-0 text-amber-200/55 transition-colors group-hover:text-amber-200" />
      </div>

      <h3 className="font-serif text-xl font-semibold text-amber-50 transition-colors group-hover:text-amber-200">
        {festival.name[language]}
      </h3>

      <p className="text-xs font-medium text-amber-100/80">{festival.date[language]}</p>

      {!compact && (
        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-300/90">
          {festival.summary[language]}
        </p>
      )}

      {!compact && festival.beings.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-1.5 border-t border-[var(--border-warm)] pt-3">
          {festival.beings.map((slug) => (
            <span
              key={slug}
              className="rounded-md border border-amber-200/30 bg-amber-200/10 px-2 py-0.5 text-xs text-amber-100"
            >
              {deityBySlug[slug]?.meta.name ?? slug}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
