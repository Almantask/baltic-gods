'use client';

import { useMemo, useState } from "react";
import { FestivalCard } from "@/components/FestivalCard";
import { JuostaDivider } from "@/components/BalticMotifs";
import { useTranslation } from "@/lib/i18n";
import { filterFestivals } from "@/lib/search";
import type { FestivalCardData, FestivalSeason } from "@/types/content";

const SEASON_ORDER: FestivalSeason[] = ["winter", "spring", "summer", "autumn"];

export function FestivalsContent({ festivals }: { festivals: FestivalCardData[] }) {
  const { strings } = useTranslation();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => filterFestivals(festivals, query), [festivals, query]);
  const bySeason = useMemo(
    () =>
      SEASON_ORDER.map((season) => ({
        season,
        entries: filtered.filter((festival) => festival.season === season),
      })).filter((group) => group.entries.length > 0),
    [filtered],
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
          {strings.festivals.title}
        </p>
        <h1 className="text-4xl font-semibold text-amber-50 sm:text-5xl">
          {strings.festivals.heading}
        </h1>
        <p className="max-w-2xl text-sm text-[var(--sand-muted)]">
          {strings.festivals.intro} · {filtered.length}{" "}
          {filtered.length === 1 ? strings.festivals.festivalFound : strings.festivals.festivalsFound}
        </p>
      </div>

      <JuostaDivider />

      <label className="block max-w-xl text-sm text-zinc-200">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
          {strings.festivals.searchPlaceholder}
        </span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[var(--border-warm)] bg-[#0a1230]/85 px-4 py-2.5 text-sm text-amber-50 placeholder:text-zinc-500 transition focus:border-amber-200/60 focus:outline-none"
          placeholder={strings.festivals.inputPlaceholder}
        />
      </label>

      {bySeason.length === 0 ? (
        <p className="text-sm text-[var(--sand-muted)]">{strings.festivals.noResults}</p>
      ) : (
        bySeason.map(({ season, entries }) => (
          <section key={season} aria-labelledby={`season-${season}`} className="space-y-3">
            <h2
              id={`season-${season}`}
              className="text-xs font-semibold uppercase tracking-[0.26em] text-amber-200/85"
            >
              {strings.festivals.seasons[season]}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {entries.map((festival) => (
                <FestivalCard key={festival.slug} festival={festival} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
