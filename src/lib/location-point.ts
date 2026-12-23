import type { Language, LocationMapData, LocationPoint } from "@/types/content";

export function toLocationPoint(
  location: LocationMapData,
  language: Language,
  fallback?: LocationPoint,
): LocationPoint {
  return {
    id: location.id,
    name: location.name[language] ?? fallback?.name ?? location.name.en,
    coordinates: location.coordinates,
    region: location.region,
    description: location.description[language] ?? fallback?.description ?? location.description.en,
    siteType: location.siteType,
    aura: location.aura,
    deity: location.deity,
    significance: location.significance[language] ?? fallback?.significance ?? location.significance.en,
  };
}
