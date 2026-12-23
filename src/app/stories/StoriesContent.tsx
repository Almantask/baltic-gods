'use client';

import { useMemo, useState } from "react";
import { StoryCard } from "@/components/StoryCard";
import { JuostaDivider } from "@/components/BalticMotifs";
import { useTranslation } from "@/lib/i18n";
import { filterStories } from "@/lib/search";
import type { StoryCardData } from "@/types/content";

export function StoriesContent({ stories }: { stories: StoryCardData[] }) {
  const { strings } = useTranslation();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => filterStories(stories, query), [stories, query]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
          {strings.stories.title}
        </p>
        <h1 className="text-4xl font-semibold text-amber-50 sm:text-5xl">
          {strings.stories.legendsAndTales}
        </h1>
        <p className="max-w-2xl text-sm text-[var(--sand-muted)]">
          {strings.stories.intro} · {filtered.length}{" "}
          {filtered.length === 1 ? strings.stories.storyFound : strings.stories.storiesFound}
        </p>
      </div>

      <JuostaDivider />

      <label className="block max-w-xl text-sm text-zinc-200">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)]">
          {strings.stories.searchPlaceholder}
        </span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[var(--border-warm)] bg-[#0a1230]/85 px-4 py-2.5 text-sm text-amber-50 placeholder:text-zinc-500 transition focus:border-amber-200/60 focus:outline-none"
          placeholder={strings.stories.inputPlaceholder}
        />
      </label>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((story) => (
          <StoryCard key={story.slug} story={story} />
        ))}
      </div>
    </div>
  );
}
