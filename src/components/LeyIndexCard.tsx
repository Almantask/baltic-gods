'use client';

import { memo } from "react";
import { Link } from "@/components/Link";
import { useTranslation } from "@/lib/i18n";
import type { LocationPoint } from "@/types/content";

interface LeyIndexCardProps {
  location: LocationPoint;
  isSelected?: boolean;
  onClick?: () => void;
  showDescription?: boolean;
}

export const LeyIndexCard = memo(function LeyIndexCard({
  location,
  isSelected,
  onClick,
  showDescription = true,
}: LeyIndexCardProps) {
  const { strings } = useTranslation();
  const translatedSiteType = strings.map.categories[location.siteType] ?? location.siteType;

  return (
    <div
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      role="button"
      tabIndex={0}
      className={`group cursor-pointer rounded-lg border px-4 py-3.5 transition-all duration-200 ${
        isSelected
          ? "border-amber-200/55 bg-amber-200/[0.08] shadow-[0_0_20px_rgba(214,167,79,0.1)]"
          : "border-[var(--border-warm)] bg-[#0a1230]/60 hover:border-amber-200/35 hover:bg-white/[0.03]"
      }`}
    >
      <div className="flex w-full items-start justify-between gap-2 text-left">
        <div className="min-w-0 space-y-0.5">
          <p
            className={`font-serif text-base font-semibold leading-snug transition-colors ${
              isSelected ? "text-amber-50" : "text-amber-100/95 group-hover:text-amber-50"
            }`}
          >
            {location.name}
          </p>
          <p className="text-xs text-[var(--sand-muted)]">
            {strings.location.regions[location.region] ?? location.region} · {translatedSiteType}
          </p>
        </div>
        <span className="shrink-0 whitespace-nowrap font-mono text-xs tabular-nums text-zinc-400">
          {location.coordinates[0].toFixed(2)}°N, {location.coordinates[1].toFixed(2)}°E
        </span>
      </div>

      {showDescription && (
        <p
          className={`mt-2.5 text-sm leading-relaxed transition-colors ${
            isSelected ? "text-zinc-200" : "text-zinc-300/90 group-hover:text-zinc-200"
          }`}
        >
          {location.description}
        </p>
      )}

      <div className="mt-3 flex items-center justify-end border-t border-[var(--border-warm)] pt-2.5">
        <Link
          href={`/locations/${location.id}`}
          onClick={(e) => e.stopPropagation()}
          className={`rounded-md border px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
            isSelected
              ? "border-amber-200/45 bg-amber-200/15 text-amber-50"
              : "border-[var(--border-warm)] bg-white/[0.03] text-[var(--sand-muted)] hover:border-amber-200/40 hover:text-amber-50"
          }`}
        >
          {strings.actions.more}
        </Link>
      </div>
    </div>
  );
});
