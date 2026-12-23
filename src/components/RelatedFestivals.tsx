"use client";

import type { FestivalCardData } from "@/types/content";
import { FestivalCard } from "@/components/FestivalCard";
import { useTranslation } from "@/lib/i18n";

/** "Festivals" block shown on deity and location pages. Renders nothing when the list is empty. */
export function RelatedFestivals({ festivals }: { festivals: FestivalCardData[] }) {
  const { strings } = useTranslation();
  if (festivals.length === 0) return null;

  return (
    <section id="festivals" aria-labelledby="related-festivals-heading" className="scroll-mt-24 space-y-4">
      <div>
        <h3 id="related-festivals-heading" className="text-2xl font-semibold text-amber-100">
          {strings.festivals.related}
        </h3>
        <p className="text-xs text-[var(--sand-muted)]">{strings.festivals.relatedIntro}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {festivals.map((festival) => (
          <FestivalCard key={festival.slug} festival={festival} compact />
        ))}
      </div>
    </section>
  );
}
