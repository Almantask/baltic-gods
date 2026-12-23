'use client';

import Link from "next/link";
import { festivalBySlug } from "@/content/festivals";
import { deityBySlug } from "@/content/deities";
import { findLocationPoint } from "@/content/locations";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JuostaDivider } from "@/components/BalticMotifs";
import { DeityLoreBody } from "@/components/DeityLoreBody";
import { useTranslation, formatReference } from "@/lib/i18n";

const tagBeing =
  "rounded-md border border-amber-200/35 bg-amber-200/10 px-2.5 py-1 text-xs font-medium text-amber-100 transition hover:border-amber-200/65 hover:bg-amber-200/20";
const tagPlace =
  "rounded-md border border-[var(--moss)] bg-[#19241e]/85 px-2.5 py-1 text-xs text-[var(--moss-text)] transition hover:border-amber-200/45 hover:text-amber-100";
const label = "text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sand-muted)]";

export function FestivalDetailContent({ slug }: { slug: string }) {
  const { language, strings } = useTranslation();
  const entry = festivalBySlug[slug];
  if (!entry) return null;

  const { meta } = entry;
  const FestivalContent = entry.contentByLang[language] ?? entry.Content;
  const places = (meta.locationIds ?? [])
    .map((id) => findLocationPoint(id, language))
    .filter((loc): loc is NonNullable<typeof loc> => Boolean(loc));
  const parallels = (meta.relatedFestivals ?? []).filter((s) => festivalBySlug[s]);

  return (
    <article className="flex flex-col gap-8">
      <Breadcrumbs
        items={[
          { label: strings.nav.home, href: "/" },
          { label: strings.nav.festivals, href: "/festivals" },
          { label: meta.name[language] },
        ]}
      />

      <header className="glass relative overflow-hidden rounded-xl p-7 sm:p-10">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{ background: `linear-gradient(to right, transparent, ${meta.accent}, transparent)` }}
        />

        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-amber-200/85">
          <span>{strings.festivals.traditions[meta.tradition]}</span>
          <span aria-hidden="true" className="text-amber-200/40">◆</span>
          <span className="text-[var(--sand-muted)]">{strings.festivals.seasons[meta.season]}</span>
          <span aria-hidden="true" className="text-amber-200/40">◆</span>
          <span className="text-[var(--sand-muted)]">{meta.regionDetails[language]}</span>
        </div>

        <h1 className="mt-3 text-4xl font-semibold text-amber-50 sm:text-5xl">{meta.name[language]}</h1>
        <p className="mt-1 text-sm text-[var(--sand-muted)]">{meta.altNames[language]}</p>

        <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-amber-100/85">
          {meta.summary[language]}
        </p>

        <dl className="mt-6 grid gap-4 border-t border-[var(--border-warm)] pt-5 sm:grid-cols-2">
          <div>
            <dt className={label}>{strings.festivals.date}</dt>
            <dd className="mt-1 text-sm text-zinc-200">{meta.date[language]}</dd>
          </div>
          <div>
            <dt className={label}>{strings.festivals.tradition}</dt>
            <dd className="mt-1 text-sm text-zinc-200">
              {meta.tribe[language]} · {meta.period[language]}
            </dd>
          </div>
        </dl>

        {(meta.beings.length > 0 || places.length > 0 || parallels.length > 0) && (
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            {meta.beings.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className={label}>{strings.festivals.beings}:</span>
                {meta.beings.map((beingSlug) => (
                  <Link key={beingSlug} href={`/pantheon/${beingSlug}`} className={tagBeing}>
                    {deityBySlug[beingSlug]?.meta.name ?? beingSlug}
                  </Link>
                ))}
              </div>
            )}
            {places.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className={label}>{strings.festivals.locations}:</span>
                {places.map((loc) => (
                  <Link key={loc.id} href={`/locations/${loc.id}`} className={tagPlace}>
                    {loc.name}
                  </Link>
                ))}
              </div>
            )}
            {parallels.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className={label}>{strings.festivals.parallels}:</span>
                {parallels.map((s) => (
                  <Link key={s} href={`/festivals/${s}`} className={tagBeing}>
                    {festivalBySlug[s].meta.name[language]}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </header>

      <section className="glass rounded-xl px-6 py-10 sm:px-12 sm:py-12">
        <div className="mx-auto max-w-[65ch]">
          <DeityLoreBody factCheckLabel={strings.festivals.factCheckToggle} contentKey={`${slug}-${language}`}>
            <FestivalContent />
          </DeityLoreBody>
        </div>
        <JuostaDivider className="mx-auto mt-10 max-w-xs" />
      </section>

      <div className="glass rounded-xl p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <Link
            href="/festivals"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-warm)] bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-100 transition hover:border-amber-200/45 hover:bg-amber-200/10"
          >
            ← {strings.festivals.backToFestivals}
          </Link>

          {meta.references.length > 0 && (
            <div className="flex-1 sm:max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200/85">
                {strings.festivals.references}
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
