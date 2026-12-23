"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import { SacredMap } from "@/components/SacredMap";
import { LeyIndexCard } from "@/components/LeyIndexCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DeitySigil, JuostaDivider } from "@/components/BalticMotifs";
import { DeityLoreBody, type TocHeading } from "@/components/DeityLoreBody";
import { deityBySlug } from "@/content/deities";
import { findLocationPoint } from "@/content/locations";
import { getFestivalsForDeity } from "@/content/festivals";
import { RelatedFestivals } from "@/components/RelatedFestivals";
import { useSearchParams } from "next/navigation";
import {
  useTranslation,
  resolveTranslatedText,
  formatReference,
  localizeSymbol,
  localizeKeyword,
  localizeMaterialLegacy,
} from "@/lib/i18n";
import { domainPalette, toggleCategoryFocus } from "@/lib/constants";
import {
  getDeityHeroImage,
  getDeityMotif,
  getUniqueDisplayKeywords,
} from "@/lib/deity-visuals";
import type { Domain, LocationPoint, SiteCategory } from "@/types/content";

const domainKey: Record<Domain, "domainGod" | "domainCreature" | "domainPerson"> = {
  God: "domainGod",
  Creature: "domainCreature",
  Person: "domainPerson",
};

const ROMAN_PLATES = ["I", "II", "III", "IV", "V", "VI"];

export function DeityDetailContent({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const { language, strings } = useTranslation();
  const entry = deityBySlug[slug];
  const [hiddenCategories, setHiddenCategories] = useState<Set<SiteCategory>>(new Set());
  const [tocHeadings, setTocHeadings] = useState<TocHeading[]>([]);

  const toggleCategory = useCallback((category: SiteCategory) => {
    setHiddenCategories((prev) => toggleCategoryFocus(prev, category));
  }, []);

  const [manualSelectedId, setManualSelectedId] = useState<string | undefined>(undefined);

  const locations = useMemo<LocationPoint[]>(
    () =>
      entry
        ? entry.meta.locations
            .map((loc) => findLocationPoint(loc.id, language, loc))
            .filter((loc): loc is LocationPoint => Boolean(loc))
        : [],
    [entry, language],
  );

  const visibleLocations = useMemo(
    () =>
      hiddenCategories.size === 0
        ? locations
        : locations.filter((loc) => !hiddenCategories.has(loc.siteType)),
    [hiddenCategories, locations],
  );

  if (!entry) {
    return null;
  }

  const requestedLocation = searchParams.get("location") ?? undefined;
  const selectedLocationId =
    manualSelectedId ||
    (locations.some((l) => l.id === requestedLocation)
      ? requestedLocation
      : locations[0]?.id);
  const arrivedLocation = requestedLocation
    ? locations.find((loc) => loc.id === requestedLocation)
    : undefined;

  const accent = entry.meta.accent || domainPalette[entry.meta.domain] || "#d6a74f";
  const motif = getDeityMotif(entry.meta);
  const heroImageUrl = getDeityHeroImage(entry.meta);

  const localizedAltName = entry.meta.altNames?.[language]?.trim();
  const showAltName = Boolean(
    localizedAltName && localizedAltName.toLowerCase() !== entry.meta.name.trim().toLowerCase(),
  );

  const displayKeywords = getUniqueDisplayKeywords(
    entry.meta,
    (word) => entry.meta.keywordsByLang?.[word]?.[language] ?? localizeKeyword(word, language),
    6,
  );

  const LangContent = entry.contentByLang[language] ?? entry.Content;

  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { label: strings.nav.home, href: "/" },
          { label: strings.nav.pantheon, href: "/pantheon" },
          { label: entry.meta.name },
        ]}
      />

      <section
        className="relative overflow-hidden rounded-xl border border-[var(--border-warm)] px-7 py-10 shadow-2xl sm:px-10 sm:py-14"
        style={{
          backgroundImage: `linear-gradient(110deg, rgba(5,7,8,0.94) 0%, rgba(8,12,10,0.78) 58%, rgba(5,7,8,0.68) 100%), url(${heroImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px]"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-3xl space-y-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-100"
                style={{
                  borderColor: `${accent}66`,
                  backgroundColor: `${accent}1a`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                {strings.pantheon[domainKey[entry.meta.domain]]}
              </span>
            </div>

            <h1 className="text-4xl font-semibold text-amber-50 sm:text-5xl lg:text-6xl">
              {entry.meta.name}
            </h1>

            {showAltName && (
              <p className="text-xs leading-relaxed text-[var(--moss-text)]">
                <span className="uppercase tracking-[0.16em] text-[var(--sand-muted)]">
                  {strings.deity.alsoKnownAs}:{" "}
                </span>
                <span>{localizedAltName}</span>
              </p>
            )}

            <p className="font-serif text-xl italic text-amber-100/90">
              {entry.meta.epithet[language]}
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-200/95">
              {entry.meta.summary[language]}
            </p>

            {displayKeywords.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {displayKeywords.map((label) => (
                  <span
                    key={label}
                    className="rounded-md border border-[var(--border-warm)] bg-black/45 px-2.5 py-1 text-xs text-zinc-200 backdrop-blur-sm"
                  >
                    {label}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div
            aria-hidden="true"
            className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[var(--border-warm)] bg-black/45 backdrop-blur-sm sm:flex"
            style={{ color: accent }}
          >
            <DeitySigil motif={motif} className="h-11 w-11 opacity-85" />
          </div>
        </div>
      </section>

      {arrivedLocation && (
        <div className="flex items-center justify-between gap-4 rounded-lg border border-amber-200/35 bg-amber-200/[0.08] px-4 py-3 text-sm text-amber-100">
          <span>
            {strings.deity.arrivedViaMap}{" "}
            <strong className="font-semibold text-amber-50">{arrivedLocation.name}</strong>
          </span>
          <a
            href="#sacred-geography"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200 underline underline-offset-4"
          >
            {strings.deity.sacredGeography} ↓
          </a>
        </div>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)]">
        <article className="glass rounded-xl p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-amber-100">
            {strings.deity.lore}
          </h2>
          <DeityLoreBody
            factCheckLabel={strings.deity.factCheckToggle}
            contentKey={`${slug}-${language}`}
            onHeadingsReady={setTocHeadings}
          >
            <LangContent />
          </DeityLoreBody>
        </article>

        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {tocHeadings.length > 0 && (
            <nav
              aria-label={strings.deity.inThisEntry}
              className="glass rounded-xl p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-200">
                {strings.deity.inThisEntry}
              </p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {tocHeadings.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="block rounded px-2 py-1 text-zinc-300 transition hover:bg-white/[0.04] hover:text-amber-100"
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
                {locations.length > 0 && (
                  <li>
                    <a
                      href="#sacred-geography"
                      className="block rounded px-2 py-1 text-zinc-300 transition hover:bg-white/[0.04] hover:text-amber-100"
                    >
                      {strings.deity.sacredGeography}
                    </a>
                  </li>
                )}
                {(entry.meta.references ?? []).length > 0 && (
                  <li>
                    <a
                      href="#scholarly-references"
                      className="block rounded px-2 py-1 text-zinc-300 transition hover:bg-white/[0.04] hover:text-amber-100"
                    >
                      {strings.deity.references}
                    </a>
                  </li>
                )}
              </ul>
            </nav>
          )}

          {(entry.meta.symbols ?? []).length > 0 && (
            <div className="glass rounded-xl p-5">
              <h3 className="text-lg font-semibold text-amber-100">
                {strings.deity.symbolicCards}
              </h3>
              <dl className="mt-3 divide-y divide-[var(--border-warm)] text-sm">
                {(entry.meta.symbols ?? []).map((symbol, idx) => {
                  const localized = localizeSymbol(symbol, language);
                  return (
                    <div key={`${localized.label}-${idx}`} className="py-2.5 first:pt-0 last:pb-0">
                      <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200/85">
                        {localized.label}
                      </dt>
                      <dd className="mt-1 leading-relaxed text-zinc-200">
                        {localized.detail}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          )}

          {(entry.meta.materialLegacy ?? []).length > 0 && (
            <div className="glass rounded-xl p-5">
              <h3 className="text-lg font-semibold text-amber-100">
                {strings.deity.materialLegacy}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                {(entry.meta.materialLegacy ?? []).map((item, idx) => (
                  <li key={typeof item === "string" ? item : idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 text-[0.55rem] text-amber-200/80"
                    >
                      ◆
                    </span>
                    <span>{localizeMaterialLegacy(item, language)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {locations.length > 0 && (
        <>
          <JuostaDivider />
          <section id="sacred-geography" className="scroll-mt-24 space-y-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-2xl font-semibold text-amber-100">
                {strings.deity.sacredGeography}
              </h3>
              <p className="text-xs text-[var(--sand-muted)]">
                {strings.deity.clickMarkers}
              </p>
            </div>
            <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
              <SacredMap
                locations={locations}
                selectedLocationId={selectedLocationId}
                onSelect={(loc) => setManualSelectedId(loc.id)}
                allowNavigate
                hiddenCategories={hiddenCategories}
                onToggleCategory={toggleCategory}
              />
              <aside className="glass flex flex-col gap-3 rounded-xl p-5">
                <h4 className="text-base font-semibold text-amber-100">
                  {strings.deity.relatedLocations}
                </h4>
                {visibleLocations.map((loc) => (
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
        </>
      )}

      <RelatedFestivals festivals={getFestivalsForDeity(slug)} />

      {(entry.meta.gallery ?? []).length > 0 && (
        <section className="glass rounded-xl p-6 sm:p-8">
          <h3 className="text-2xl font-semibold text-amber-100">
            {strings.deity.gallery}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {(entry.meta.gallery ?? []).map((item, idx) => (
              <div
                key={typeof item.title === "string" ? item.title : item.title.en}
                className="flex flex-col rounded-lg border border-[var(--border-warm)] bg-[#0a1230]/70 p-4 text-sm"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--sand-muted)]">
                  <span className="font-mono uppercase tracking-[0.2em]">
                    Plate {ROMAN_PLATES[idx] ?? idx + 1}
                  </span>
                  <span style={{ color: accent }}>
                    <DeitySigil motif={motif} className="h-4 w-4 opacity-70" />
                  </span>
                </div>
                <p className="mt-2 font-serif text-base font-semibold text-amber-100">
                  {resolveTranslatedText(item.title, language)}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--moss-text)]">
                  {resolveTranslatedText(item.medium, language)}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {resolveTranslatedText(item.note, language)}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {(entry.meta.references ?? []).length > 0 && (
        <section
          id="scholarly-references"
          className="glass scroll-mt-24 rounded-xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-warm)] pb-4">
            <h3 className="text-xl font-semibold text-amber-100">
              {strings.deity.references}
            </h3>
            <Link
              href="/pantheon"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--sand-muted)] transition hover:text-amber-200"
            >
              ← {strings.deity.backToPantheon}
            </Link>
          </div>
          <ol className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 text-xs leading-relaxed text-zinc-300 md:grid-cols-2">
            {(entry.meta.references ?? []).map((ref, idx) => {
              const formatted = formatReference(ref, language);
              return (
                <li key={`${ref}-${idx}`} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-5 shrink-0 font-mono text-[0.7rem] text-amber-200/65">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                  {formatted.url ? (
                    <a
                      href={formatted.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-100/90 underline decoration-amber-200/35 underline-offset-4 transition hover:text-amber-200 hover:decoration-amber-200"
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
