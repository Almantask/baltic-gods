import type {
  DeityMeta,
  Domain,
  FestivalMeta,
  LocationMapData,
  LocationPoint,
  StoryMeta,
} from "@/types/content";

/** Contents of `/search-index.json`, which the site-wide search fetches when first used. */
export interface SearchIndex {
  deities: Pick<DeityMeta, "slug" | "name" | "domain" | "epithet" | "keywords">[];
  stories: Pick<StoryMeta, "slug" | "title" | "summary">[];
  festivals: Pick<FestivalMeta, "slug" | "name" | "altNames" | "summary" | "date">[];
  locations: LocationMapData[];
}

const normalize = (value: string) => value.toLowerCase().trim();

export function filterDeities<T extends Pick<DeityMeta, "name" | "domain" | "epithet" | "keywords">>(
  deities: T[],
  { query, domain }: { query?: string; domain?: Domain },
): T[] {
  const normalized = normalize(query ?? "");
  return deities.filter((deity) => {
    if (domain && deity.domain !== domain) return false;
    if (!normalized) return true;
    return (
      deity.name.toLowerCase().includes(normalized) ||
      deity.keywords.some((k) => k.toLowerCase().includes(normalized)) ||
      Object.values(deity.epithet).some((v) => v.toLowerCase().includes(normalized))
    );
  });
}

export function filterLocations(locations: LocationPoint[], query?: string): LocationPoint[] {
  const normalized = normalize(query ?? "");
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

export function filterStories<T extends Pick<StoryMeta, "title" | "summary">>(
  stories: T[],
  query?: string,
): T[] {
  const normalized = normalize(query ?? "");
  if (!normalized) return stories;
  return stories.filter((story) => {
    return (
      Object.values(story.title).some((v) => v.toLowerCase().includes(normalized)) ||
      Object.values(story.summary).some((v) => v.toLowerCase().includes(normalized))
    );
  });
}

export function filterFestivals<
  T extends Pick<FestivalMeta, "name" | "altNames" | "summary" | "date">,
>(festivals: T[], query?: string): T[] {
  const normalized = normalize(query ?? "");
  if (!normalized) return festivals;
  return festivals.filter((festival) =>
    [festival.name, festival.altNames, festival.summary, festival.date].some((field) =>
      Object.values(field).some((v) => v.toLowerCase().includes(normalized)),
    ),
  );
}
