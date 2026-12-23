"use client";

import { Link } from "@/components/Link";
import type { DeityCardData, Domain } from "@/types/content";
import { domainPalette } from "@/lib/constants";
import { getDeityMotif } from "@/lib/deity-visuals";
import { DeitySigil } from "@/components/BalticMotifs";
import { useTranslation } from "@/lib/i18n";

interface Props {
  deity: DeityCardData;
  highlight?: boolean;
}

const domainKey: Record<Domain, "domainGod" | "domainCreature" | "domainPerson"> = {
  God: "domainGod",
  Creature: "domainCreature",
  Person: "domainPerson",
};

export function DeityCard({ deity, highlight }: Props) {
  const { language, strings } = useTranslation();
  const altName = deity.altNames[language]?.trim();
  const showAltName = Boolean(altName && altName !== deity.name);
  const accent = deity.accent || domainPalette[deity.domain] || "#d6a74f";
  const motif = getDeityMotif(deity);

  return (
    <Link
      href={`/pantheon/${deity.slug}`}
      className="baltic-card group relative flex flex-col gap-3 overflow-hidden rounded-xl p-5 hover:-translate-y-0.5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] opacity-65 transition-opacity group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: accent }}
              aria-hidden="true"
            />
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--sand-muted)]">
              {strings.pantheon[domainKey[deity.domain]]}
            </span>
            {highlight && (
              <span className="rounded border border-amber-200/35 bg-amber-200/10 px-1.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-amber-200">
                {strings.deity.highlighted}
              </span>
            )}
          </div>
          <h3 className="mt-1.5 font-serif text-xl font-semibold text-amber-50 transition-colors group-hover:text-amber-200">
            {deity.name}
          </h3>
        </div>

        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-warm)] bg-white/[0.025] transition-colors group-hover:border-amber-200/35"
          style={{ color: accent }}
        >
          <DeitySigil motif={motif} className="h-5 w-5 opacity-85 transition-opacity group-hover:opacity-100" />
        </span>
      </div>

      <p className="text-sm italic leading-snug text-amber-100/80">
        {deity.epithet[language]}
      </p>

      <p
        className="line-clamp-3 text-sm leading-relaxed text-zinc-300/90"
        title={deity.summary[language]}
      >
        {deity.summary[language]}
      </p>

      {showAltName && (
        <div className="mt-auto border-t border-[var(--border-warm)] pt-2.5">
          <p
            className="truncate text-xs text-[var(--moss-text)]"
            title={altName}
          >
            {altName}
          </p>
        </div>
      )}
    </Link>
  );
}
