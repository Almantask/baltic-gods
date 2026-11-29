'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import {
  Map as MapGL,
  Layer,
  Marker,
  NavigationControl,
  Popup,
  Source,
  type LayerProps,
  type MapLayerMouseEvent,
  type MapRef,
} from "react-map-gl/maplibre";
import type { GeoJSONSource } from "maplibre-gl";
import { locationCategories, auraPalette } from "@/lib/constants";
import {
  MAP_CENTER,
  MAP_FONT_BOLD,
  MAX_BOUNDS,
  MAX_ZOOM,
  MIN_ZOOM,
  SACRED_DARK_STYLE,
} from "@/lib/map-config";
import { useTranslation } from "@/lib/i18n";
import type { LocationPoint, SiteCategory } from "@/types/content";

const ALL_CATEGORIES = Object.keys(locationCategories) as SiteCategory[];

const SOURCE_ID = "sacred-locations";
const CLUSTER_LAYER_ID = "sacred-clusters";
const CLUSTER_COUNT_LAYER_ID = "sacred-cluster-count";
const POINT_LAYER_ID = "sacred-points";
const SELECTED_LAYER_ID = "sacred-point-selected";
const INTERACTIVE_LAYER_IDS = [CLUSTER_LAYER_ID, POINT_LAYER_ID, SELECTED_LAYER_ID];

const clusterLayer: LayerProps = {
  id: CLUSTER_LAYER_ID,
  type: "circle",
  filter: ["has", "point_count"],
  paint: {
    "circle-color": "#1b231f",
    "circle-opacity": 0.92,
    "circle-stroke-color": auraPalette.amber,
    "circle-stroke-width": 1.5,
    "circle-radius": ["step", ["get", "point_count"], 14, 10, 18, 50, 22],
  },
};

const clusterCountLayer: LayerProps = {
  id: CLUSTER_COUNT_LAYER_ID,
  type: "symbol",
  filter: ["has", "point_count"],
  layout: {
    "text-field": ["get", "point_count_abbreviated"],
    "text-font": MAP_FONT_BOLD,
    "text-size": 12,
    "text-allow-overlap": true,
  },
  paint: { "text-color": "#f3dfb1" },
};

const pointLayer: LayerProps = {
  id: POINT_LAYER_ID,
  type: "circle",
  filter: ["!", ["has", "point_count"]],
  paint: {
    "circle-color": ["get", "color"],
    "circle-radius": 7,
    "circle-stroke-color": "#ffffff",
    "circle-stroke-width": 1,
  },
};

interface LocationFeatureProperties {
  id: string;
  color: string;
}

interface SacredMapProps {
  locations: LocationPoint[];
  selectedLocationId?: string;
  onSelect?: (location: LocationPoint) => void;
  compact?: boolean;
  allowNavigate?: boolean;
  hiddenCategories?: Set<SiteCategory>;
  onToggleCategory?: (category: SiteCategory) => void;
  nearMeActive?: boolean;
  nearMeLoading?: boolean;
  onNearMeClick?: () => void;
  userLocation?: [number, number] | null;
  hideLegend?: boolean;
}

export function SacredMap({
  locations,
  selectedLocationId,
  onSelect,
  compact,
  allowNavigate = false,
  hiddenCategories: hiddenCategoriesProp,
  onToggleCategory,
  nearMeActive,
  nearMeLoading,
  onNearMeClick,
  userLocation,
  hideLegend = false,
}: SacredMapProps) {
  const { strings } = useTranslation();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hiddenCategoriesInternal, setHiddenCategoriesInternal] = useState<Set<SiteCategory>>(new Set());
  const [legendCollapsed, setLegendCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [cursor, setCursor] = useState<string>("");
  const mapRef = useRef<MapRef | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      containerRef.current.requestFullscreen();
    }
  }, []);

  const isControlled = hiddenCategoriesProp !== undefined;
  const hiddenCategories = isControlled ? hiddenCategoriesProp : hiddenCategoriesInternal;

  const visibleLocations = useMemo(
    () => hiddenCategories.size === 0
      ? locations
      : locations.filter((loc) => !hiddenCategories.has(loc.siteType)),
    [locations, hiddenCategories],
  );

  const toggleCategory = useCallback((category: SiteCategory) => {
    if (isControlled) {
      onToggleCategory?.(category);
    } else {
      setHiddenCategoriesInternal((prev) => {
        const next = new Set(prev);
        if (next.has(category)) {
          next.delete(category);
        } else {
          next.add(category);
        }
        return next;
      });
    }
  }, [isControlled, onToggleCategory]);

  const locationsById = useMemo(
    () => new Map(locations.map((loc) => [loc.id, loc])),
    [locations],
  );

  /* GeoJSON uses [lng, lat] order; LocationPoint.coordinates is [lat, lng]. */
  const locationsGeoJson = useMemo(
    () => ({
      type: "FeatureCollection" as const,
      features: visibleLocations.map((loc) => ({
        type: "Feature" as const,
        geometry: {
          type: "Point" as const,
          coordinates: [loc.coordinates[1], loc.coordinates[0]],
        },
        properties: { id: loc.id, color: auraPalette[loc.aura] } satisfies LocationFeatureProperties,
      })),
    }),
    [visibleLocations],
  );

  const selectedLocation = useMemo(
    () => (selectedLocationId ? locationsById.get(selectedLocationId) : undefined),
    [locationsById, selectedLocationId],
  );

  const hoveredLocation = useMemo(
    () => (hoveredId ? locationsById.get(hoveredId) : undefined),
    [locationsById, hoveredId],
  );

  const hoveredLocationCategory = hoveredLocation
    ? (strings.map.categories[hoveredLocation.siteType] ?? hoveredLocation.siteType)
    : undefined;

  const selectedLayer = useMemo<LayerProps>(
    () => ({
      id: SELECTED_LAYER_ID,
      type: "circle",
      filter: [
        "all",
        ["!", ["has", "point_count"]],
        ["==", ["get", "id"], selectedLocationId ?? ""],
      ],
      paint: {
        "circle-color": ["get", "color"],
        "circle-radius": 10,
        "circle-stroke-color": "#ffffff",
        "circle-stroke-width": 2,
      },
    }),
    [selectedLocationId],
  );

  /* Initial camera: centre on the selected location when one is given. */
  const [initialViewState] = useState(() => ({
    latitude: selectedLocation?.coordinates[0] ?? MAP_CENTER.latitude,
    longitude: selectedLocation?.coordinates[1] ?? MAP_CENTER.longitude,
    zoom: compact ? 6 : 7,
  }));

  useEffect(() => {
    if (!mapLoaded || !selectedLocation || !mapRef.current) return;
    mapRef.current.easeTo({
      center: [selectedLocation.coordinates[1], selectedLocation.coordinates[0]],
    });
  }, [mapLoaded, selectedLocation]);

  useEffect(() => {
    if (!mapLoaded || !mapRef.current || !nearMeActive || !userLocation) return;

    const currentZoom = mapRef.current.getZoom();
    mapRef.current.easeTo({
      center: [userLocation[1], userLocation[0]],
      ...(currentZoom < 9 ? { zoom: 9 } : {}),
    });
  }, [mapLoaded, nearMeActive, userLocation]);

  const handleClick = useCallback(
    (loc: LocationPoint) => {
      onSelect?.(loc);
      if (allowNavigate) {
        router.push(`/locations/${loc.id}`);
      }
    },
    [onSelect, allowNavigate, router],
  );

  const handleMapClick = useCallback(
    async (e: MapLayerMouseEvent) => {
      const feature = e.features?.[0];
      if (!feature) return;

      if (feature.layer.id === CLUSTER_LAYER_ID) {
        const map = mapRef.current;
        const source = map?.getSource(SOURCE_ID) as GeoJSONSource | undefined;
        if (!map || !source || feature.geometry.type !== "Point") return;
        const zoom = await source.getClusterExpansionZoom(feature.properties.cluster_id as number);
        const [lng, lat] = feature.geometry.coordinates;
        map.easeTo({ center: [lng, lat], zoom });
        return;
      }

      const loc = locationsById.get(feature.properties.id as string);
      if (loc) handleClick(loc);
    },
    [locationsById, handleClick],
  );

  const handleMouseMove = useCallback((e: MapLayerMouseEvent) => {
    const feature = e.features?.[0];
    setCursor(feature ? "pointer" : "");
    const isPoint = feature && feature.layer.id !== CLUSTER_LAYER_ID;
    setHoveredId(isPoint ? (feature.properties.id as string) : null);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCursor("");
    setHoveredId(null);
  }, []);

  return (
    <div
      ref={containerRef}
      className={clsx(
        "sacred-map-container relative overflow-hidden border border-white/10 shadow-2xl",
        isFullscreen ? "h-full w-full" : compact ? "h-80 rounded-3xl" : "h-[520px] rounded-3xl",
      )}
    >
      <MapGL
        ref={mapRef}
        mapStyle={SACRED_DARK_STYLE}
        initialViewState={initialViewState}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        maxBounds={MAX_BOUNDS}
        dragRotate={false}
        touchPitch={false}
        pitchWithRotate={false}
        attributionControl={{ compact: true }}
        style={{ width: "100%", height: "100%" }}
        cursor={cursor}
        interactiveLayerIds={INTERACTIVE_LAYER_IDS}
        onLoad={() => setMapLoaded(true)}
        onClick={handleMapClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <NavigationControl position="bottom-right" showCompass={false} />
        <Source
          id={SOURCE_ID}
          type="geojson"
          data={locationsGeoJson}
          cluster
          clusterRadius={50}
          clusterMaxZoom={MAX_ZOOM - 1}
        >
          <Layer {...clusterLayer} />
          <Layer {...clusterCountLayer} />
          <Layer {...pointLayer} />
          <Layer {...selectedLayer} />
        </Source>
        {nearMeActive && userLocation && (
          <Marker longitude={userLocation[1]} latitude={userLocation[0]} anchor="center">
            <span
              aria-hidden="true"
              className="block h-3.5 w-3.5 rounded-full border-2 border-white bg-sky-400 shadow-[0_0_0_6px_rgba(56,189,248,0.25)]"
            />
          </Marker>
        )}
        {hoveredLocation && (
          <Popup
            longitude={hoveredLocation.coordinates[1]}
            latitude={hoveredLocation.coordinates[0]}
            anchor="bottom"
            offset={12}
            closeButton={false}
            closeOnClick={false}
            maxWidth="260px"
            className="sacred-map-popup"
          >
            <div className="min-w-[180px] text-xs">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-amber-50">{hoveredLocation.name}</p>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.65rem] uppercase tracking-wide text-zinc-300">
                  {hoveredLocation.region}
                </span>
              </div>
              <p className="mt-1 text-zinc-300">{hoveredLocationCategory}</p>
              <p className="mt-1 text-zinc-400">{hoveredLocation.description}</p>
            </div>
          </Popup>
        )}
      </MapGL>

      {!mapLoaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-b from-zinc-900/70 to-black/80">
          <span className="text-sm text-zinc-400">Loading map…</span>
        </div>
      )}

      {!compact && !hideLegend && (
        <div className="absolute left-3 top-3 flex flex-col rounded-xl border border-white/10 bg-black/70 backdrop-blur">
          <button
            type="button"
            onClick={() => setLegendCollapsed((prev) => !prev)}
            aria-expanded={!legendCollapsed}
            aria-label={legendCollapsed ? strings.map.showLegend : strings.map.hideLegend}
            className="flex items-center gap-1 px-2 py-1.5 text-[0.6rem] text-zinc-300 hover:bg-white/10 focus:outline-none focus:ring-1 focus:ring-white/20"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className={clsx("h-3 w-3 transition-transform", legendCollapsed && "-rotate-90")}
            >
              <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            </svg>
            {strings.map.legendToggle}
          </button>
          {!legendCollapsed && (
            <div className="flex flex-col gap-1 px-2 pb-1.5">
              {ALL_CATEGORIES.map((category) => {
                const color = locationCategories[category];
                const isHidden = hiddenCategories.has(category);
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => toggleCategory(category)}
                    aria-pressed={!isHidden}
                    className={clsx(
                      "flex items-center gap-1.5 rounded-md px-1 py-0.5 text-left transition-opacity hover:bg-white/10 focus:outline-none focus:ring-1 focus:ring-white/20",
                      isHidden ? "opacity-40" : "opacity-100",
                    )}
                  >
                    <span
                      className="inline-block h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <span className="text-[0.6rem] leading-tight text-zinc-300">
                      {strings.map.categories[category]}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
          {onNearMeClick && (
            <button
              type="button"
              onClick={onNearMeClick}
              disabled={nearMeLoading}
              aria-pressed={nearMeActive}
              className={clsx(
                "flex items-center gap-1.5 rounded-b-xl border-t px-2 py-1.5 text-xs transition focus:outline-none focus:ring-1 focus:ring-white/20",
                nearMeActive
                  ? "border-amber-200/50 bg-amber-200/20 font-semibold text-amber-100"
                  : "border-white/10 text-zinc-300 hover:bg-white/10",
              )}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3.5 w-3.5"
              >
                <path fillRule="evenodd" d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.274 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" clipRule="evenodd" />
              </svg>
              {nearMeLoading ? strings.map.nearMeLoading : strings.map.nearMe}
            </button>
          )}
        </div>
      )}
      {!compact && (
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? strings.map.exitFullscreen : strings.map.fullscreen}
          className={clsx(
            "absolute right-3 top-3 flex items-center justify-center rounded-xl border border-white/10 bg-black/70 p-2 backdrop-blur",
            "text-zinc-300 hover:bg-white/10 focus:outline-none focus:ring-1 focus:ring-white/20",
          )}
        >
          {isFullscreen ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path fillRule="evenodd" d="M3.28 2.22a.75.75 0 0 0-1.06 1.06L5.44 6.5H2.75a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 .75-.75v-4.5a.75.75 0 0 0-1.5 0v2.69L3.28 2.22ZM16.72 2.22a.75.75 0 0 1 1.06 1.06L14.56 6.5h2.69a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 1.5 0v2.69l3.22-3.22ZM3.28 17.78a.75.75 0 0 1-1.06-1.06L5.44 13.5H2.75a.75.75 0 0 1 0-1.5h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-2.69l-3.22 3.22ZM16.72 17.78a.75.75 0 0 0 1.06-1.06L14.56 13.5h2.69a.75.75 0 0 0 0-1.5h-4.5a.75.75 0 0 0-.75.75v4.5a.75.75 0 0 0 1.5 0v-2.69l3.22 3.22Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path fillRule="evenodd" d="M4.25 2A2.25 2.25 0 0 0 2 4.25v2a.75.75 0 0 0 1.5 0v-2a.75.75 0 0 1 .75-.75h2a.75.75 0 0 0 0-1.5h-2ZM13.75 2a.75.75 0 0 0 0 1.5h2a.75.75 0 0 1 .75.75v2a.75.75 0 0 0 1.5 0v-2A2.25 2.25 0 0 0 15.75 2h-2ZM3.5 13.75a.75.75 0 0 0-1.5 0v2A2.25 2.25 0 0 0 4.25 18h2a.75.75 0 0 0 0-1.5h-2a.75.75 0 0 1-.75-.75v-2ZM16.5 13.75a.75.75 0 0 1 1.5 0v2A2.25 2.25 0 0 1 15.75 18h-2a.75.75 0 0 1 0-1.5h2a.75.75 0 0 0 .75-.75v-2Z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}
