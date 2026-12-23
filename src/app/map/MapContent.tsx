"use client";

import { useCallback, useMemo, useState, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { LazySacredMap } from "@/components/LazyMaps";
import { LeyIndexCard } from "@/components/LeyIndexCard";
import { JuostaDivider } from "@/components/BalticMotifs";
import { useTranslation } from "@/lib/i18n";
import { filterLocations } from "@/lib/search";
import { toLocationPoint } from "@/lib/location-point";
import { haversineDistance, NEAR_ME_RADIUS_KM } from "@/lib/geo";
import { toggleCategoryFocus } from "@/lib/constants";
import type { LocationMapData, SiteCategory } from "@/types/content";

export function MapContent({ locations }: { locations: LocationMapData[] }) {
  const { language, strings } = useTranslation();
  const parentRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | undefined>(undefined);
  const [hiddenCategories, setHiddenCategories] = useState<Set<SiteCategory>>(new Set());
  const [nearMeActive, setNearMeActive] = useState(false);
  const [nearMeLoading, setNearMeLoading] = useState(false);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const points = useMemo(
    () => locations.map((location) => toLocationPoint(location, language)),
    [locations, language],
  );
  const filtered = useMemo(() => filterLocations(points, query), [points, query]);

  const nearFiltered = useMemo(() => {
    if (!nearMeActive || !userLocation) return filtered;
    return filtered.filter(
      (loc) => haversineDistance(userLocation, loc.coordinates) <= NEAR_ME_RADIUS_KM,
    );
  }, [filtered, nearMeActive, userLocation]);

  const visibleLocations = useMemo(
    () => hiddenCategories.size === 0
      ? nearFiltered
      : nearFiltered.filter((loc) => !hiddenCategories.has(loc.siteType)),
    [nearFiltered, hiddenCategories],
  );

  const rowVirtualizer = useVirtualizer({
    count: visibleLocations.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 116,
    overscan: 5,
  });

  const toggleCategory = useCallback((category: SiteCategory) => {
    setHiddenCategories((prev) => toggleCategoryFocus(prev, category));
  }, []);

  const handleNearMeClick = useCallback(() => {
    if (nearMeActive) {
      setNearMeActive(false);
      return;
    }

    if (userLocation) {
      setNearMeActive(true);
      return;
    }

    setNearMeLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation([position.coords.latitude, position.coords.longitude]);
        setNearMeActive(true);
        setNearMeLoading(false);
      },
      () => {
        setNearMeLoading(false);
      },
    );
  }, [nearMeActive, userLocation]);

  const selectedLocation = visibleLocations.find((loc) => loc.id === selected);
  const effectiveSelected = selectedLocation ? selected : undefined;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
          {strings.map.legend}
        </p>
        <h1 className="text-4xl font-semibold text-amber-50 sm:text-5xl">{strings.map.title}</h1>
        <p className="text-sm text-[var(--sand-muted)]">{strings.map.markerAction}</p>
      </div>

      <JuostaDivider />

      <label className="block text-sm text-zinc-200">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--sand-muted)]">
          {strings.map.searchPlaceholder}
        </span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="mt-2 w-full rounded-lg border border-[var(--border-warm)] bg-[#0a1230]/85 px-4 py-2.5 text-amber-50 placeholder:text-zinc-500 transition focus:border-amber-200/60 focus:outline-none"
          placeholder="Ridge, dune, spring..."
        />
      </label>

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <LazySacredMap
            locations={nearFiltered}
            selectedLocationId={effectiveSelected}
            onSelect={(loc) => setSelected(loc.id)}
            allowNavigate
            hiddenCategories={hiddenCategories}
            onToggleCategory={toggleCategory}
            nearMeActive={nearMeActive}
            nearMeLoading={nearMeLoading}
            onNearMeClick={handleNearMeClick}
            userLocation={userLocation}
          />
        </div>

        <aside className="glass flex flex-col gap-4 rounded-xl p-4">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-warm)] pb-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                {strings.map.legend}
              </p>
              <span className="font-mono text-xs text-[var(--sand-muted)]">
                {visibleLocations.length}
              </span>
            </div>
            <div
              ref={parentRef}
              className="custom-scrollbar mt-3 overflow-y-auto pr-1.5 text-sm text-zinc-200"
              style={{ maxHeight: "360px" }}
            >
              <div
                style={{
                  height: `${rowVirtualizer.getTotalSize()}px`,
                  width: "100%",
                  position: "relative",
                }}
              >
                {rowVirtualizer.getVirtualItems().map((virtualItem) => {
                  const loc = visibleLocations[virtualItem.index];
                  return (
                    <div
                      key={virtualItem.key}
                      data-index={virtualItem.index}
                      ref={rowVirtualizer.measureElement}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        transform: `translateY(${virtualItem.start}px)`,
                        paddingBottom: "8px",
                      }}
                    >
                      <LeyIndexCard
                        location={loc}
                        isSelected={effectiveSelected === loc.id}
                        onClick={() => setSelected(loc.id)}
                        showDescription={false}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-t border-[var(--border-warm)] pt-3.5 text-sm text-zinc-200">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
              {strings.map.coordinates}
            </p>
            {selectedLocation ? (
              <div className="mt-2 space-y-1.5">
                <p className="font-serif text-base font-semibold text-amber-100">
                  {selectedLocation.name}
                </p>
                <p className="font-mono text-xs text-[var(--sand-muted)]">
                  {selectedLocation.coordinates[0].toFixed(3)}°N ·{" "}
                  {selectedLocation.coordinates[1].toFixed(3)}°E
                </p>
                <p className="text-sm leading-relaxed text-zinc-300">
                  {selectedLocation.significance}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-[var(--sand-muted)]">
                {strings.map.selectMarker}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
