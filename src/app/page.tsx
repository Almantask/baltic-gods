'use client';

import Link from "next/link";
import { DeityCard } from "@/components/DeityCard";
import { StoryCard } from "@/components/StoryCard";
import { JuostaDivider, AuseklisMark } from "@/components/BalticMotifs";
import { deities } from "@/content/deities";
import { stories } from "@/content/stories";
import { findLocationPoint, getLocationPoints } from "@/content/locations";
import { HERO_IMAGES, withBasePath } from "@/lib/deity-visuals";
import { useTranslation } from "@/lib/i18n";

const CURATED_LOCATION_IDS = [
  "aukstaitija-oaks",
  "nida-dunes",
  "kernave-mounds",
  "sigulda-springs",
];

const CURATED_STORY_SLUGS = [
  "thunder-oak-of-perkunas",
  "egle-queen-of-serpents",
  "jurate-and-kastytis",
];

export default function Home() {
  const { language, strings } = useTranslation();

  const featured = ["perkunas", "saule", "laima"]
    .map((slug) => deities.find((d) => d.meta.slug === slug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const featuredStories = CURATED_STORY_SLUGS
    .map((slug) => stories.find((s) => s.meta.slug === slug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  const curatedLocations = CURATED_LOCATION_IDS
    .map((id) => findLocationPoint(id, language))
    .filter((loc): loc is NonNullable<typeof loc> => Boolean(loc));

  const featuredLocations =
    curatedLocations.length >= 4
      ? curatedLocations
      : getLocationPoints(language).slice(0, 4);

  const heroImageUrl = withBasePath(HERO_IMAGES.grove);

  return (
    <div className="flex flex-col gap-14">
      <section
        className="relative overflow-hidden rounded-xl border border-[var(--border-warm)] px-7 py-14 shadow-2xl sm:px-10 sm:py-20"
        style={{
          backgroundImage: `linear-gradient(105deg, rgba(5,7,8,0.92) 0%, rgba(7,11,9,0.72) 52%, rgba(5,7,8,0.55) 100%), url(${heroImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050708]/85 via-transparent to-[#050708]/35" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-amber-200/90">
              <AuseklisMark className="h-4 w-4 text-amber-200" />
              <span>{strings.home.atlasMeta}</span>
            </div>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] text-amber-50 sm:text-6xl lg:text-[4rem]">
              {strings.home.heroTitle}
            </h1>
            <p className="mt-4 max-w-xl text-lg italic leading-relaxed text-zinc-200/90 sm:text-xl">
              {strings.home.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/pantheon"
                className="rounded-md bg-[var(--amber)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#090d0b] shadow-lg transition hover:bg-[var(--amber-bright)]"
              >
                {strings.home.ctaPantheon}
              </Link>
              <Link
                href="/map"
                className="rounded-md border border-amber-200/40 bg-[#0a0f0d]/70 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100 backdrop-blur-sm transition hover:border-amber-200/75 hover:bg-amber-200/15"
              >
                {strings.home.ctaMap}
              </Link>
              <Link
                href="/field-report"
                className="rounded-md border border-[var(--border-warm)] bg-black/35 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200 backdrop-blur-sm transition hover:border-amber-200/40 hover:text-amber-100"
              >
                {strings.home.ctaField}
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 border-t border-[var(--border-warm)] pt-5 text-xs lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <div>
              <p className="font-serif text-2xl font-semibold text-amber-100">{deities.length}</p>
              <p className="mt-0.5 uppercase tracking-[0.18em] text-[var(--sand-muted)]">
                {strings.search.deities}
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-amber-100">{stories.length}</p>
              <p className="mt-0.5 uppercase tracking-[0.18em] text-[var(--sand-muted)]">
                {strings.nav.stories}
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-amber-100">
                {getLocationPoints(language).length}
              </p>
              <p className="mt-0.5 uppercase tracking-[0.18em] text-[var(--sand-muted)]">
                {strings.search.locations}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
            {strings.home.featured}
          </p>
          <Link
            href="/pantheon"
            className="text-xs uppercase tracking-[0.18em] text-[var(--sand-muted)] transition hover:text-amber-200"
          >
            {strings.home.viewAll} →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((entry, idx) => (
            <DeityCard
              key={entry.meta.slug}
              deity={entry.meta}
              highlight={idx === 0}
            />
          ))}
        </div>
      </section>

      <JuostaDivider />

      <section>
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
            {strings.home.featuredStories}
          </p>
          <Link
            href="/stories"
            className="text-xs uppercase tracking-[0.18em] text-[var(--sand-muted)] transition hover:text-amber-200"
          >
            {strings.home.viewAll} →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {featuredStories.map((entry) => (
            <StoryCard key={entry.meta.slug} story={entry.meta} />
          ))}
        </div>
      </section>

      <JuostaDivider />

      <section>
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
            {strings.home.featuredLocations}
          </p>
          <Link
            href="/map"
            className="text-xs uppercase tracking-[0.18em] text-[var(--sand-muted)] transition hover:text-amber-200"
          >
            {strings.home.viewAll} →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredLocations.map((loc) => {
            const categoryLabel = strings.map.categories[loc.siteType] ?? loc.siteType;
            return (
              <Link
                key={loc.id}
                href={`/locations/${loc.id}`}
                className="baltic-card group flex flex-col rounded-xl p-5 hover:-translate-y-0.5"
              >
                <span
                  className="truncate text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-amber-200/80"
                  title={categoryLabel}
                >
                  {categoryLabel}
                </span>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-amber-50 transition-colors group-hover:text-amber-200">
                  {loc.name}
                </h3>
                <p className="mt-1 text-xs text-[var(--moss-text)]">
                  {strings.location.regions[loc.region] ?? loc.region}
                </p>
                <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-zinc-300/90">
                  {loc.description}
                </p>
                <span className="mt-auto pt-4 text-right text-xs font-semibold uppercase tracking-[0.16em] text-amber-200/80 transition-colors group-hover:text-amber-100">
                  {strings.actions.more} →
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
