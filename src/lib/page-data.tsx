import "server-only";
import type { ComponentType, ReactNode } from "react";
import { deities, deityBySlug } from "@/content/deities";
import { festivalBySlug, festivals, getFestivalsForDeity, getFestivalsForLocation } from "@/content/festivals";
import { findLocationPoint, locationById, locationEntryById, locationMetas } from "@/content/locations";
import { stories, storyBySlug } from "@/content/stories";
import type { SearchIndex } from "@/lib/search";
import { getStoryLocations } from "@/lib/story-locations";
import type {
  BeingRef,
  DeityCardData,
  DeityMeta,
  FestivalCardData,
  FestivalMeta,
  Language,
  LocationMapData,
  LocationMeta,
  LocationPoint,
  StoryCardData,
  StoryMeta,
} from "@/types/content";

/*
 * Picks what each page shows out of the full archive at build time, so the
 * browser downloads one entry (or a list of cards) instead of every entry.
 */

const isPresent = <T,>(value: T | undefined): value is T => value !== undefined;

function byLanguage<T>(build: (language: Language) => T): Record<Language, T> {
  return { en: build("en"), lt: build("lt"), lv: build("lv") };
}

function renderLore(contentByLang: Record<Language, ComponentType>): Record<Language, ReactNode> {
  return byLanguage((language) => {
    const Lore = contentByLang[language];
    return <Lore />;
  });
}

const toBeings = (slugs: string[]): BeingRef[] =>
  slugs.map((slug) => ({ slug, name: deityBySlug[slug]?.meta.name ?? slug }));

const toDeityCard = (meta: DeityMeta): DeityCardData => ({
  slug: meta.slug,
  name: meta.name,
  domain: meta.domain,
  epithet: meta.epithet,
  summary: meta.summary,
  altNames: meta.altNames,
  accent: meta.accent,
  keywords: meta.keywords,
});

const toStoryCard = (meta: StoryMeta): StoryCardData => ({
  slug: meta.slug,
  title: meta.title,
  summary: meta.summary,
  locations: meta.locations,
  regionDetails: meta.regionDetails,
  beings: toBeings(meta.beings),
});

const toFestivalCard = (meta: FestivalMeta): FestivalCardData => ({
  slug: meta.slug,
  name: meta.name,
  altNames: meta.altNames,
  summary: meta.summary,
  date: meta.date,
  season: meta.season,
  tradition: meta.tradition,
  accent: meta.accent,
  beings: toBeings(meta.beings),
});

const toMapData = (meta: LocationMeta): LocationMapData => ({
  id: meta.id,
  name: meta.name,
  coordinates: meta.coordinates,
  region: meta.region,
  description: meta.description,
  siteType: meta.siteType,
  aura: meta.aura,
  deity: meta.deity,
  significance: meta.significance,
});

/* ---------- Lists ---------- */

export const getDeityCards = () => deities.map((entry) => toDeityCard(entry.meta));
export const getStoryCards = () => stories.map((entry) => toStoryCard(entry.meta));
export const getFestivalCards = () => festivals.map((entry) => toFestivalCard(entry.meta));
export const getMapLocations = () => locationMetas.map(toMapData);

export type DeityOption = Pick<DeityMeta, "slug" | "name" | "altNames">;

export const getDeityOptions = (): DeityOption[] =>
  deities.map(({ meta }) => ({ slug: meta.slug, name: meta.name, altNames: meta.altNames }));

export function getSearchIndex(): SearchIndex {
  return {
    deities: deities.map(({ meta }) => ({
      slug: meta.slug,
      name: meta.name,
      domain: meta.domain,
      epithet: meta.epithet,
      keywords: meta.keywords,
    })),
    stories: stories.map(({ meta }) => ({
      slug: meta.slug,
      title: meta.title,
      summary: meta.summary,
    })),
    festivals: festivals.map(({ meta }) => ({
      slug: meta.slug,
      name: meta.name,
      altNames: meta.altNames,
      summary: meta.summary,
      date: meta.date,
    })),
    locations: getMapLocations(),
  };
}

/* ---------- Home ---------- */

/** Gods of the day in the order the sun meets them; hours match `day.ts`. */
const DAY_GOD_SLUGS = ["saule", "dievas", "perkunas", "laima", "zemyna"];
const MOON_SLUG = "menulis";
const UNDERGROUND_GOD_SLUGS = ["velnias", "gabija"];

const CURATED_STORY_SLUGS = [
  "thunder-oak-of-perkunas",
  "egle-queen-of-serpents",
  "jurate-and-kastytis",
];

const CURATED_LOCATION_IDS = [
  "aukstaitija-oaks",
  "nida-dunes",
  "kernave-mounds",
  "turaida-springs",
];

export type HomeDeity = Pick<DeityMeta, "slug" | "name" | "epithet" | "summary">;

const findHomeDeity = (slug: string): HomeDeity | undefined => {
  const meta = deityBySlug[slug]?.meta;
  return meta && { slug: meta.slug, name: meta.name, epithet: meta.epithet, summary: meta.summary };
};

export interface HomeData {
  dayGods: HomeDeity[];
  moon?: HomeDeity;
  undergroundGods: HomeDeity[];
  stories: Pick<StoryMeta, "slug" | "title" | "summary">[];
  places: LocationMapData[];
  placePoints: [number, number][];
  deityCount: number;
  storyCount: number;
}

export function getHomeData(): HomeData {
  return {
    dayGods: DAY_GOD_SLUGS.map(findHomeDeity).filter(isPresent),
    moon: findHomeDeity(MOON_SLUG),
    undergroundGods: UNDERGROUND_GOD_SLUGS.map(findHomeDeity).filter(isPresent),
    stories: CURATED_STORY_SLUGS.map((slug) => storyBySlug[slug]?.meta)
      .filter(isPresent)
      .map(({ slug, title, summary }) => ({ slug, title, summary })),
    places: CURATED_LOCATION_IDS.map((id) => locationById[id]).filter(isPresent).map(toMapData),
    placePoints: locationMetas.map((meta) => meta.coordinates),
    deityCount: deities.length,
    storyCount: stories.length,
  };
}

/* ---------- Detail pages: `undefined` when the entry does not exist ---------- */

export interface DeityDetailData {
  deity: Omit<DeityMeta, "locations">;
  locationsByLang: Record<Language, LocationPoint[]>;
  festivals: FestivalCardData[];
  lore: Record<Language, ReactNode>;
}

export function getDeityDetail(slug: string): DeityDetailData | undefined {
  const entry = deityBySlug[slug];
  if (!entry) return undefined;
  const { locations, ...deity } = entry.meta;
  return {
    deity,
    locationsByLang: byLanguage((language) =>
      locations.map((loc) => findLocationPoint(loc.id, language, loc)).filter(isPresent),
    ),
    festivals: getFestivalsForDeity(slug).map((festival) => toFestivalCard(festival.meta)),
    lore: renderLore(entry.contentByLang),
  };
}

export interface LocationDetailData {
  location: LocationMeta;
  /** Absent when the archive has no page for the linked being. */
  deity?: BeingRef;
  festivals: FestivalCardData[];
  lore: Record<Language, ReactNode>;
}

export function getLocationDetail(id: string): LocationDetailData | undefined {
  const entry = locationEntryById[id];
  if (!entry) return undefined;
  const deity = deityBySlug[entry.meta.deity]?.meta;
  return {
    location: entry.meta,
    deity: deity && { slug: deity.slug, name: deity.name },
    festivals: getFestivalsForLocation(id).map((festival) => toFestivalCard(festival.meta)),
    lore: renderLore(entry.contentByLang),
  };
}

export interface StoryDetailData {
  story: StoryMeta;
  beings: BeingRef[];
  locationsByLang: Record<Language, LocationPoint[]>;
  lore: Record<Language, ReactNode>;
}

export function getStoryDetail(slug: string): StoryDetailData | undefined {
  const entry = storyBySlug[slug];
  if (!entry) return undefined;
  return {
    story: entry.meta,
    beings: toBeings(entry.meta.beings),
    locationsByLang: byLanguage((language) => getStoryLocations(entry.meta, language)),
    lore: renderLore(entry.contentByLang),
  };
}

export interface FestivalDetailData {
  festival: FestivalMeta;
  beings: BeingRef[];
  places: Pick<LocationMeta, "id" | "name">[];
  parallels: Pick<FestivalMeta, "slug" | "name">[];
  lore: Record<Language, ReactNode>;
}

export function getFestivalDetail(slug: string): FestivalDetailData | undefined {
  const entry = festivalBySlug[slug];
  if (!entry) return undefined;
  const { meta } = entry;
  return {
    festival: meta,
    beings: toBeings(meta.beings),
    places: (meta.locationIds ?? [])
      .map((id) => locationById[id])
      .filter(isPresent)
      .map(({ id, name }) => ({ id, name })),
    parallels: (meta.relatedFestivals ?? [])
      .map((related) => festivalBySlug[related]?.meta)
      .filter(isPresent)
      .map((related) => ({ slug: related.slug, name: related.name })),
    lore: renderLore(entry.contentByLang),
  };
}
