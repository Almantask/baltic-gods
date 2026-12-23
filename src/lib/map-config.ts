import * as maplibregl from "maplibre-gl";
import type { ExpressionSpecification, StyleSpecification } from "maplibre-gl";
import { mapBounds } from "@/lib/constants";

let workerConfigured = false;

/**
 * Configures MapLibre GL JS v6 to load its ESM web worker from `/maplibre/`,
 * where both `maplibre-gl-worker.mjs` and its sibling `maplibre-gl-shared.mjs`
 * are synced during `npm run generate`. Prevents MIME-type 404 failures in
 * Next.js static exports (`output: "export"`).
 */
export function ensureMapLibreWorker() {
  if (workerConfigured || typeof window === "undefined") return;
  workerConfigured = true;
  if (typeof maplibregl.setWorkerUrl === "function") {
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    maplibregl.setWorkerUrl(`${basePath}/maplibre/maplibre-gl-worker.mjs`);
  }
}

/**
 * Shared configuration for the MapLibre-based maps (SacredMap, CoordinatePickerMap).
 *
 * Tiles are served by OpenFreeMap (https://openfreemap.org) — free OpenStreetMap
 * vector tiles with no API key or usage limits. To self-host instead (e.g. a
 * Protomaps PMTiles extract), only `TILE_SOURCE_URL` needs to change.
 */

export const TILE_SOURCE_URL = "https://tiles.openfreemap.org/planet";
const GLYPHS_URL = "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf";

export const MAP_FONT_REGULAR = ["Noto Sans Regular"];
export const MAP_FONT_BOLD = ["Noto Sans Bold"];

export const MAP_CENTER = {
  latitude: (mapBounds.latMin + mapBounds.latMax) / 2,
  longitude: (mapBounds.lonMin + mapBounds.lonMax) / 2,
};

export const MIN_ZOOM = 6;
export const MAX_ZOOM = 12;

/**
 * Viewport limits: generous padding around the Baltic region so that large /
 * fullscreen viewports are not forced to zoom in beyond the initial view.
 * Format: [west, south, east, north].
 */
export const MAX_BOUNDS: [number, number, number, number] = [
  mapBounds.lonMin - 8,
  mapBounds.latMin - 3,
  mapBounds.lonMax + 8,
  mapBounds.latMax + 3,
];

/* Night palette, shared with the site's panels in globals.css. */
const LAND = "#16203f";
const WATER = "#080e24";
const LABEL = "#9fb2dc";
const WATER_LABEL = "#7f9fcf";
const BORDER = "#4a5c92";

const NAME: ExpressionSpecification = ["coalesce", ["get", "name:latin"], ["get", "name"]];

/**
 * Minimal dark style: land, water, forests, rivers, borders and place labels.
 * Roads, transit and POIs are intentionally omitted.
 */
export const SACRED_DARK_STYLE: StyleSpecification = {
  version: 8,
  name: "Baltic Gods — Sacred Dark",
  glyphs: GLYPHS_URL,
  sources: {
    openmaptiles: {
      type: "vector",
      url: TILE_SOURCE_URL,
    },
  },
  layers: [
    { id: "background", type: "background", paint: { "background-color": LAND } },
    {
      id: "landcover-wood",
      type: "fill",
      source: "openmaptiles",
      "source-layer": "landcover",
      minzoom: 7,
      filter: ["==", ["get", "class"], "wood"],
      paint: {
        "fill-color": "#111a15",
        "fill-opacity": ["interpolate", ["linear"], ["zoom"], 7, 0, 9, 0.7],
      },
    },
    {
      id: "water",
      type: "fill",
      source: "openmaptiles",
      "source-layer": "water",
      paint: { "fill-color": WATER },
    },
    {
      id: "waterway-river",
      type: "line",
      source: "openmaptiles",
      "source-layer": "waterway",
      filter: ["==", ["get", "class"], "river"],
      paint: {
        "line-color": "#13222a",
        "line-width": ["interpolate", ["linear"], ["zoom"], 6, 0.5, 12, 2],
      },
    },
    {
      id: "boundary-state",
      type: "line",
      source: "openmaptiles",
      "source-layer": "boundary",
      minzoom: 7,
      filter: ["all", ["==", ["get", "admin_level"], 4], ["!=", ["get", "maritime"], 1]],
      layout: { "line-join": "round" },
      paint: { "line-color": "#1c2721", "line-dasharray": [2, 2], "line-width": 1 },
    },
    {
      id: "boundary-country",
      type: "line",
      source: "openmaptiles",
      "source-layer": "boundary",
      filter: ["all", ["==", ["get", "admin_level"], 2], ["!=", ["get", "maritime"], 1]],
      layout: { "line-join": "round", "line-cap": "round" },
      paint: {
        "line-color": BORDER,
        "line-width": ["interpolate", ["linear"], ["zoom"], 6, 1, 12, 2],
      },
    },
    {
      id: "water-name",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "water_name",
      filter: ["match", ["geometry-type"], ["Point", "MultiPoint"], true, false],
      layout: {
        "text-field": NAME,
        "text-font": MAP_FONT_REGULAR,
        "text-size": 12,
        "text-letter-spacing": 0.15,
      },
      paint: { "text-color": WATER_LABEL, "text-halo-color": WATER, "text-halo-width": 1 },
    },
    {
      id: "place-village",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      minzoom: 10,
      filter: ["==", ["get", "class"], "village"],
      layout: { "text-field": NAME, "text-font": MAP_FONT_REGULAR, "text-size": 10 },
      paint: { "text-color": "#4f6a55", "text-halo-color": LAND, "text-halo-width": 1 },
    },
    {
      id: "place-town",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      minzoom: 8,
      filter: ["==", ["get", "class"], "town"],
      layout: { "text-field": NAME, "text-font": MAP_FONT_REGULAR, "text-size": 11 },
      paint: { "text-color": LABEL, "text-halo-color": LAND, "text-halo-width": 1 },
    },
    {
      id: "place-city",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      filter: ["==", ["get", "class"], "city"],
      layout: {
        "text-field": NAME,
        "text-font": MAP_FONT_REGULAR,
        "text-size": ["interpolate", ["linear"], ["zoom"], 6, 11, 12, 15],
      },
      paint: { "text-color": LABEL, "text-halo-color": LAND, "text-halo-width": 1.2 },
    },
    {
      id: "place-country",
      type: "symbol",
      source: "openmaptiles",
      "source-layer": "place",
      maxzoom: 8,
      filter: ["==", ["get", "class"], "country"],
      layout: {
        "text-field": NAME,
        "text-font": MAP_FONT_REGULAR,
        "text-size": 13,
        "text-transform": "uppercase",
        "text-letter-spacing": 0.3,
      },
      paint: { "text-color": "#3f5546", "text-halo-color": LAND, "text-halo-width": 1 },
    },
  ],
};
