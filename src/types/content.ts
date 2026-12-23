import type { ComponentType } from "react";

export type Domain = "God" | "Creature" | "Person";

export type Language = "en" | "lt" | "lv";

export type SiteCategory =
  | "Burial/cremation sites"
  | "Communal feast sites"
  | "Field altars"
  | "Household ritual sites"
  | "Legendary creation sites"
  | "Sacred groves"
  | "Sacred hilltops"
  | "Sacred springs"
  | "Mythic hills / burial mounds"
  | "Ritual fire sites"
  | "Ritual stones"
  | "Settlement sites"
  | "Springs, rivers, lakes with cult significance"
  | "\"World tree\" analog sites"
  | "Sacrifice / offering sites"
  | "Hearth cult zones"
  | "Seasonal festival locations";

export interface LocationPoint {
  id: string;
  name: string;
  coordinates: [number, number];
  region: "Lithuania" | "Latvia" | "Old Prussia";
  description: string;
  siteType: SiteCategory;
  aura: "amber" | "moss" | "mist" | "sky" | "green";
  deity: string;
  significance: string;
}

export interface GalleryItem {
  title: string | Record<Language, string>;
  medium: string | Record<Language, string>;
  note: string | Record<Language, string>;
}

export interface SymbolicCard {
  label: string | Record<Language, string>;
  detail: string | Record<Language, string>;
}

export interface DeityMeta {
  slug: string;
  name: string;
  domain: Domain;
  epithet: Record<Language, string>;
  summary: Record<Language, string>;
  heroImage: string;
  overlay: string;
  accent: string;
  altNames: Record<Language, string>;
  keywords: string[];
  keywordsByLang?: Record<string, Record<Language, string>>;
  gallery: GalleryItem[];
  locations: LocationPoint[];
  materialLegacy: (string | Record<Language, string>)[];
  symbols: SymbolicCard[];
  regionDetails: Record<Language, string>;
  tribe: Record<Language, string>;
  period: Record<Language, string>;
  references: string[];
}

export type DeityContent = ComponentType<Record<string, unknown>>;

export interface DeityEntry {
  meta: DeityMeta;
  Content: DeityContent;
  contentByLang: Record<Language, DeityContent>;
}

export interface LocationMeta {
  id: string;
  name: Record<Language, string>;
  coordinates: [number, number];
  region: "Lithuania" | "Latvia" | "Old Prussia";
  description: Record<Language, string>;
  siteType: SiteCategory;
  aura: "amber" | "moss" | "mist" | "sky" | "green";
  deity: string;
  significance: Record<Language, string>;
  tribe: Record<Language, string>;
  period: Record<Language, string>;
  references: string[];
}

export type LocationContent = ComponentType<Record<string, unknown>>;

export interface LocationEntry {
  meta: LocationMeta;
  Content: LocationContent;
  contentByLang: Record<Language, LocationContent>;
}

export type StoryContent = ComponentType<Record<string, unknown>>;

export interface StoryMeta {
  slug: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  beings: string[];
  locationIds?: string[];
  locations: Record<Language, string>[];
  regionDetails: Record<Language, string>;
  tribe: Record<Language, string>;
  period: Record<Language, string>;
  references: string[];
}

export interface StoryEntry {
  meta: StoryMeta;
  Content: StoryContent;
  contentByLang: Record<Language, StoryContent>;
}

export type FestivalSeason = "winter" | "spring" | "summer" | "autumn";

export type FestivalTradition = "Lithuanian" | "Latvian" | "Old Prussian";

export interface FestivalMeta {
  slug: string;
  name: Record<Language, string>;
  altNames: Record<Language, string>;
  summary: Record<Language, string>;
  /** Human-readable date or movable rule, e.g. "Night of 23–24 June". */
  date: Record<Language, string>;
  season: FestivalSeason;
  /** Approximate day of year (1–366), used only to order festivals through the year. */
  calendarOrder: number;
  tradition: FestivalTradition;
  /** Deity / creature / person slugs. Their pages list this festival. */
  beings: string[];
  /** Location ids. Their pages list this festival. */
  locationIds?: string[];
  storySlugs?: string[];
  /** Parallel festivals in other traditions (e.g. Jāņi ↔ Rasos). */
  relatedFestivals?: string[];
  regionDetails: Record<Language, string>;
  tribe: Record<Language, string>;
  period: Record<Language, string>;
  references: string[];
  accent: string;
}

export type FestivalContent = ComponentType<Record<string, unknown>>;

export interface FestivalEntry {
  meta: FestivalMeta;
  Content: FestivalContent;
  contentByLang: Record<Language, FestivalContent>;
}

/* ---------- Trimmed shapes that pages send to the browser ---------- */

export interface BeingRef {
  slug: string;
  name: string;
}

export type DeityCardData = Pick<
  DeityMeta,
  "slug" | "name" | "domain" | "epithet" | "summary" | "altNames" | "accent" | "keywords"
>;

export type StoryCardData = Pick<
  StoryMeta,
  "slug" | "title" | "summary" | "locations" | "regionDetails"
> & { beings: BeingRef[] };

export type FestivalCardData = Pick<
  FestivalMeta,
  "slug" | "name" | "altNames" | "summary" | "date" | "season" | "tradition" | "accent"
> & { beings: BeingRef[] };

export type LocationMapData = Omit<LocationMeta, "tribe" | "period" | "references">;
