import { deities } from "@/content/deities";
import { getLocationPoints } from "@/content/locations";
import { stories } from "@/content/stories";
import { festivals } from "@/content/festivals";
import { DEFAULT_LANGUAGE } from "@/lib/constants";
import type { DeityEntry, Domain, FestivalEntry, Language, StoryEntry } from "@/types/content";

const normalize = (value: string) => value.toLowerCase().trim();

export function filterDeities({
  query,
  domain,
}: { query?: string; domain?: Domain }) {
  const normalized = normalize(query ?? "");
  return deities.filter((entry) => {
    if (domain && entry.meta.domain !== domain) return false;
    if (!normalized) return true;
    return (
      entry.meta.name.toLowerCase().includes(normalized) ||
      entry.meta.keywords.some((k) => k.toLowerCase().includes(normalized)) ||
      Object.values(entry.meta.epithet).some((v) => v.toLowerCase().includes(normalized))
    );
  });
}

export function searchLocations(query?: string, language: Language = DEFAULT_LANGUAGE) {
  const normalized = normalize(query ?? "");
  const locations = getLocationPoints(language);
  if (!normalized) return locations;
  return locations.filter((loc) => {
    return (
      loc.name.toLowerCase().includes(normalized) ||
      loc.region.toLowerCase().includes(normalized) ||
      loc.siteType.toLowerCase().includes(normalized) ||
      loc.significance.toLowerCase().includes(normalized)
    );
  });
}

export function getDeity(slug: string): DeityEntry | undefined {
  return deities.find((entry) => entry.meta.slug === slug);
}

export function filterStories(query?: string): StoryEntry[] {
  const normalized = normalize(query ?? "");
  if (!normalized) return stories;
  return stories.filter((entry) => {
    return (
      Object.values(entry.meta.title).some((v) => v.toLowerCase().includes(normalized)) ||
      Object.values(entry.meta.summary).some((v) => v.toLowerCase().includes(normalized))
    );
  });
}

export function filterFestivals(query?: string): FestivalEntry[] {
  const normalized = normalize(query ?? "");
  if (!normalized) return festivals;
  return festivals.filter(({ meta }) =>
    [meta.name, meta.altNames, meta.summary, meta.date].some((field) =>
      Object.values(field).some((v) => v.toLowerCase().includes(normalized)),
    ),
  );
}
