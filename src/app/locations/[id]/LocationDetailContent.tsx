"use client";

import Link from "next/link";
import { useMemo } from "react";
import { SacredMap } from "@/components/SacredMap";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { locationEntryById, findLocationPoint } from "@/content/locations";
import { deityBySlug } from "@/content/deities";
import { getFestivalsForLocation } from "@/content/festivals";
import { RelatedFestivals } from "@/components/RelatedFestivals";
import { auraPalette } from "@/lib/constants";
import { useTranslation, formatReference } from "@/lib/i18n";

export function LocationDetailContent({ id }: { id: string }) {
  const { language, strings } = useTranslation();
  const entry = locationEntryById[id];
  const meta = entry?.meta;

  const location = useMemo(
    () => (meta ? findLocationPoint(id, language) : undefined),
    [id, language, meta],
  );

  if (!entry || !meta || !location) {
    return null;
  }

  const deity = deityBySlug[meta.deity];
  const aura = auraPalette[meta.aura];
  const coordinates = `${meta.coordinates[0].toFixed(3)}°N · ${meta.coordinates[1].toFixed(3)}°E`;
  const LocationContent = entry.contentByLang[language] ?? entry.Content;

  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { label: strings.nav.home, href: "/" },
          { label: strings.nav.map, href: "/map" },
          { label: location.name },
        ]}
      />

      <section
        className="relative overflow-hidden rounded-xl border border-[var(--border-warm)] px-7 py-10 shadow-2xl sm:px-10 sm:py-12"
        style={{
          backgroundImage: `linear-gradient(130deg, rgba(6,9,8,0.94), rgba(10,15,13,0.88)), radial-gradient(circle at 12% 18%, ${aura}33, transparent 42%), radial-gradient(circle at 85% 12%, ${aura}24, transparent 36%)`,
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{ background: `linear-gradient(90deg, transparent, ${aura}, transparent)` }}
        />

        <div className="relative flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md border border-amber-200/35 bg-amber-200/10 px-2.5 py-1 font-semibold uppercase tracking-[0.2em] text-amber-100">
              {strings.location.overview}
            </span>
            <span className="rounded-md border border-[var(--border-warm)] bg-white/[0.04] px-2.5 py-1 text-amber-50">
              {strings.map.categories[meta.siteType] ?? meta.siteType}
            </span>
            <span className="rounded-md border border-[var(--moss)] bg-[#22305f]/80 px-2.5 py-1 text-[var(--moss-text)]">
              {strings.location.regions[meta.region] ?? meta.region}
            </span>
          </div>

          <h1 className="text-4xl font-semibold text-amber-50 sm:text-5xl">
            {location.name}
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-zinc-200">
            {meta.description[language] ?? meta.description.en}
          </p>

          <div className="mt-1 flex flex-wrap gap-3 text-xs text-[var(--sand-muted)]">
            <span className="rounded-md border border-[var(--border-warm)] bg-black/40 px-3 py-1 font-mono">
              {strings.location.coordinates}: {coordinates}
            </span>
            <span className="rounded-md border border-[var(--border-warm)] bg-black/40 px-3 py-1 capitalize">
              {strings.location.aura}: {strings.location.auraNames[meta.aura] ?? meta.aura}
            </span>
          </div>
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          <div className="glass rounded-xl p-6">
            <h2 className="text-xl font-semibold text-amber-100">
              {strings.location.significance}
            </h2>
            <p className="mt-3 leading-relaxed text-zinc-200">
              {meta.significance[language] ?? meta.significance.en}
            </p>
          </div>
          <div className="glass rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-amber-100">
              {strings.location.lore}
            </h2>
            <div className="editorial-prose mt-4">
              <LocationContent />
            </div>
          </div>
        </div>

        <div className="glass flex flex-col gap-4 rounded-xl p-6 lg:sticky lg:top-24">
          <h3 className="text-lg font-semibold text-amber-100">
            {strings.location.overview}
          </h3>
          <dl className="divide-y divide-[var(--border-warm)] text-sm">
            <div className="py-2.5 first:pt-0">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200/85">
                {strings.location.region}
              </dt>
              <dd className="mt-1 text-zinc-200">
                {strings.location.regions[meta.region] ?? meta.region}
              </dd>
            </div>
            <div className="py-2.5">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200/85">
                {strings.location.siteType}
              </dt>
              <dd className="mt-1 text-zinc-200">
                {strings.map.categories[meta.siteType] ?? meta.siteType}
              </dd>
            </div>
            <div className="py-2.5">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200/85">
                {strings.location.coordinates}
              </dt>
              <dd className="mt-1 font-mono text-xs text-zinc-200">{coordinates}</dd>
            </div>
            <div className="py-2.5 last:pb-0">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200/85">
                {strings.location.deityLink}
              </dt>
              <dd className="mt-1 text-zinc-200">{deity?.meta.name ?? meta.deity}</dd>
            </div>
          </dl>
          {deity && (
            <Link
              href={`/pantheon/${deity.meta.slug}?location=${meta.id}`}
              className="inline-flex items-center justify-center rounded-md border border-amber-200/45 bg-amber-200/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-100 transition hover:bg-amber-200/20"
            >
              {strings.location.openDeity} →
            </Link>
          )}
        </div>
      </div>

      <div className="glass rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-amber-100">
            {strings.location.mapPreview}
          </h3>
          <Link
            href="/map"
            className="rounded-md border border-[var(--border-warm)] bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-100 transition hover:border-amber-200/45"
          >
            ← {strings.location.backToMap}
          </Link>
        </div>
        <div className="mt-4">
          <SacredMap
            locations={[location]}
            selectedLocationId={location.id}
            compact
            allowNavigate={false}
          />
        </div>
      </div>

      <RelatedFestivals festivals={getFestivalsForLocation(id)} />

      {(meta.references ?? []).length > 0 && (
        <section className="glass rounded-xl p-6">
          <h3 className="text-base font-semibold text-amber-100">
            {strings.deity.references}
          </h3>
          <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-xs leading-relaxed text-zinc-300 md:grid-cols-2">
            {(meta.references ?? []).map((ref, idx) => {
              const formatted = formatReference(ref, language);
              return (
                <li key={`${ref}-${idx}`} className="flex items-start gap-2">
                  <span className="w-5 shrink-0 font-mono text-amber-200/65">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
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
          </ol>
        </section>
      )}
    </div>
  );
}
