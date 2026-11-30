"use client";

import Link from "next/link";
import type { StoryMeta } from "@/types/content";
import { deityBySlug } from "@/content/deities";
import { useTranslation } from "@/lib/i18n";
import { AustrasKoksMark } from "@/components/BalticMotifs";

interface Props {
  story: StoryMeta;
}

export function StoryCard({ story }: Props) {
  const { language } = useTranslation();

  return (
    <Link
      href={`/stories/${story.slug}`}
      className="baltic-card group relative flex flex-col gap-3.5 overflow-hidden rounded-xl p-5 hover:-translate-y-0.5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-200/50 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
      />

      <div className="flex items-center justify-between gap-2 text-xs text-[var(--sand-muted)]">
        <span className="truncate uppercase tracking-[0.16em]">
          {story.regionDetails[language]}
        </span>
        <AustrasKoksMark className="h-4 w-4 shrink-0 text-amber-200/55 transition-colors group-hover:text-amber-200" />
      </div>

      <h3 className="font-serif text-xl font-semibold text-amber-50 transition-colors group-hover:text-amber-200">
        {story.title[language]}
      </h3>

      <p className="line-clamp-3 text-sm leading-relaxed text-zinc-300/90">
        {story.summary[language]}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 border-t border-[var(--border-warm)] pt-3">
        {story.beings.map((slug) => {
          const deity = deityBySlug[slug];
          return (
            <span
              key={slug}
              className="rounded-md border border-amber-200/30 bg-amber-200/10 px-2 py-0.5 text-xs text-amber-100"
            >
              {deity ? deity.meta.name : slug}
            </span>
          );
        })}
        {story.locations.map((loc) => (
          <span
            key={loc.en}
            className="rounded-md border border-[var(--moss)] bg-[#19241e]/80 px-2 py-0.5 text-xs text-[var(--moss-text)]"
          >
            {loc[language]}
          </span>
        ))}
      </div>
    </Link>
  );
}
