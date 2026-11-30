'use client';

import Link from "next/link";
import { useMemo, useState } from "react";
import { storyBySlug } from "@/content/stories";
import { deityBySlug } from "@/content/deities";
import { SacredMap } from "@/components/SacredMap";
import { LeyIndexCard } from "@/components/LeyIndexCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JuostaDivider } from "@/components/BalticMotifs";
import { getStoryLocations } from "@/lib/story-locations";
import { useTranslation, formatReference } from "@/lib/i18n";
import type { LocationPoint } from "@/types/content";

export function StoryDetailContent({ slug }: { slug: string }) {
  const { language, strings } = useTranslation();
  const entry = storyBySlug[slug];
  const relatedLocations = useMemo<LocationPoint[]>(
    () => (entry ? getStoryLocations(entry.meta, language) : []),
    [entry, language],
  );
  const [manualSelectedId, setManualSelectedId] = useState<string | undefined>(undefined);
  const selectedLocationId = useMemo(() => {
    if (manualSelectedId && relatedLocations.some((loc) => loc.id === manualSelectedId)) {
      return manualSelectedId;
    }
    return relatedLocations[0]?.id;
  }, [manualSelectedId, relatedLocations]);

  if (!entry) return null;
  const { meta } = entry;

  const StoryContent = entry.contentByLang[language];

  return (
    <article className="flex flex-col gap-8">
      <Breadcrumbs
        items={[
          { label: strings.nav.home, href: "/" },
          { label: strings.nav.stories, href: "/stories" },
          { label: meta.title[language] },
        ]}
      />

      <header className="glass relative overflow-hidden rounded-xl p-7 sm:p-10">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-200/60 to-transparent"
        />

        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-amber-200/85">
          <span>{strings.stories.title}</span>
          <span aria-hidden="true" className="text-amber-200/40">◆</span>
          <span className="text-[var(--sand-muted)]">{meta.regionDetails[language]}</span>
          <span aria-hidden="true" className="text-amber-200/40">◆</span>
          <span className="text-[var(--sand-muted)]">{meta.period[language]}</span>
        </div>

        <h1 className="mt-3 text-4xl font-semibold text-amber-50 sm:text-5xl">
          {meta.title[language]}
        </h1>

        <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-amber-100/85">
          {meta.summary[language]}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-warm)] pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sand-muted)]">
              {strings.stories.beings}:
            </span>
            {meta.beings.map((beingSlug) => {
              const deity = deityBySlug[beingSlug];
              return (
                <Link
                  key={beingSlug}
                  href={`/pantheon/${beingSlug}`}
                  className="rounded-md border border-amber-200/35 bg-amber-200/10 px-2.5 py-1 text-xs font-medium text-amber-100 transition hover:border-amber-200/65 hover:bg-amber-200/20"
                >
                  {deity ? deity.meta.name : beingSlug}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sand-muted)]">
              {strings.stories.locations}:
            </span>
            {relatedLocations.length > 0
              ? relatedLocations.map((loc) => (
                  <Link
                    key={loc.id}
                    href={`/locations/${loc.id}`}
                    className="rounded-md border border-[var(--moss)] bg-[#19241e]/85 px-2.5 py-1 text-xs text-[var(--moss-text)] transition hover:border-amber-200/45 hover:text-amber-100"
                  >
                    {loc.name}
                  </Link>
                ))
              : meta.locations.map((loc) => (
                  <span
                    key={loc.en}
                    className="rounded-md border border-[var(--moss)] bg-[#19241e]/85 px-2.5 py-1 text-xs text-[var(--moss-text)]"
                  >
                    {loc[language]}
                  </span>
                ))}
          </div>
        </div>
      </header>

      <section className="glass rounded-xl px-6 py-10 sm:px-12 sm:py-12">
        <div className="editorial-prose story-prose mx-auto max-w-[65ch]">
          <StoryContent />
        </div>
        <JuostaDivider className="mx-auto mt-10 max-w-xs" />
      </section>

      {relatedLocations.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-amber-200">
                {strings.stories.relatedLocations}
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-amber-50">
                {strings.stories.storyMapTitle}
              </h2>
              <p className="text-sm text-[var(--sand-muted)]">
                {strings.stories.storyMapDescription}
              </p>
            </div>
            <span className="text-xs uppercase tracking-[0.18em] text-zinc-400">
              {strings.map.markerAction}
            </span>
          </div>
          <div className="grid items-start gap-5 lg:grid-cols-[1.25fr_0.75fr]">
            <SacredMap
              locations={relatedLocations}
              selectedLocationId={selectedLocationId}
              onSelect={(loc) => setManualSelectedId(loc.id)}
              allowNavigate
              hideLegend
            />
            <aside className="glass flex flex-col gap-3 rounded-xl p-5">
              {relatedLocations.map((loc) => (
                <LeyIndexCard
                  key={loc.id}
                  location={loc}
                  isSelected={loc.id === selectedLocationId}
                  onClick={() => setManualSelectedId(loc.id)}
                />
              ))}
            </aside>
          </div>
        </section>
      )}

      <div className="glass rounded-xl p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-warm)] bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-100 transition hover:border-amber-200/45 hover:bg-amber-200/10"
          >
            ← {strings.stories.backToStories}
          </Link>

          {meta.references.length > 0 && (
            <div className="flex-1 sm:max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/85">
                {strings.stories.references}
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-300">
                {meta.references.map((ref) => {
                  const formatted = formatReference(ref, language);
                  return (
                    <li key={ref} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-amber-200/60">◆</span>
                      {formatted.url ? (
                        <a
                          href={formatted.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-100/90 underline decoration-amber-200/35 underline-offset-4 transition hover:text-amber-200"
                        >
                          {formatted.text} ↗
                        </a>
                      ) : (
                        <span>{formatted.text}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
