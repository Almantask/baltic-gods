'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Map as MapGL,
  Marker,
  NavigationControl,
  type MapLayerMouseEvent,
  type MapLayerTouchEvent,
} from "react-map-gl/maplibre";
import clsx from "clsx";
import {
  ensureMapLibreWorker,
  MAP_CENTER,
  MAX_BOUNDS,
  MAX_ZOOM,
  MIN_ZOOM,
  SACRED_DARK_STYLE,
} from "@/lib/map-config";
import { useTranslation } from "@/lib/i18n";
import "./maplibre.css";

ensureMapLibreWorker();

const LONG_PRESS_DURATION_MS = 2000;

const INITIAL_VIEW_STATE = { ...MAP_CENTER, zoom: 7 };

interface CoordinatePickerMapProps {
  /** Current pin position; `null` means no pin on the map. */
  pin: { lat: number; lng: number } | null;
  /** Called when the user long-presses to place (or move) the pin. */
  onPinChange: (lat: number, lng: number) => void;
}

export function CoordinatePickerMap({ pin, onPinChange }: CoordinatePickerMapProps) {
  const { strings } = useTranslation();
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMultiTouch = useRef(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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

  const clearPressTimer = useCallback(() => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  }, []);

  /* Clean up on unmount */
  useEffect(() => clearPressTimer, [clearPressTimer]);

  const startPress = useCallback(
    (lat: number, lng: number) => {
      clearPressTimer();
      pressTimer.current = setTimeout(() => {
        if (!isMultiTouch.current) {
          onPinChange(lat, lng);
        }
        pressTimer.current = null;
      }, LONG_PRESS_DURATION_MS);
    },
    [clearPressTimer, onPinChange],
  );

  const handleMouseDown = useCallback(
    (e: MapLayerMouseEvent) => {
      if (isMultiTouch.current) return;
      startPress(e.lngLat.lat, e.lngLat.lng);
    },
    [startPress],
  );

  /* Touch: a single finger starts the long-press; a second finger (pinch-to-zoom) cancels it. */
  const handleTouchStart = useCallback(
    (e: MapLayerTouchEvent) => {
      if (e.points.length > 1) {
        isMultiTouch.current = true;
        clearPressTimer();
        return;
      }
      isMultiTouch.current = false;
      startPress(e.lngLat.lat, e.lngLat.lng);
    },
    [clearPressTimer, startPress],
  );

  const handleTouchMove = useCallback(
    (e: MapLayerTouchEvent) => {
      if (e.points.length > 1) {
        isMultiTouch.current = true;
        clearPressTimer();
      }
    },
    [clearPressTimer],
  );

  const handleTouchEnd = useCallback(
    (e: MapLayerTouchEvent) => {
      clearPressTimer();
      if (e.points.length === 0) {
        isMultiTouch.current = false;
      }
    },
    [clearPressTimer],
  );

  /* Suppress the browser context menu so long-press on touch devices works cleanly. */
  const handleContextMenu = useCallback((e: MapLayerMouseEvent) => {
    e.originalEvent.preventDefault();
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="coordinate-picker-map"
      className={clsx(
        "coordinate-picker-container relative select-none overflow-hidden border border-white/10 shadow-2xl",
        isFullscreen ? "h-full w-full" : "rounded-2xl",
      )}
      style={isFullscreen ? { WebkitTouchCallout: "none" } : { height: 300, WebkitTouchCallout: "none" }}
    >
      <MapGL
        mapStyle={SACRED_DARK_STYLE}
        initialViewState={INITIAL_VIEW_STATE}
        minZoom={MIN_ZOOM}
        maxZoom={MAX_ZOOM}
        maxBounds={MAX_BOUNDS}
        dragRotate={false}
        touchPitch={false}
        pitchWithRotate={false}
        attributionControl={{ compact: true }}
        style={{ width: "100%", height: "100%" }}
        onLoad={() => setMapLoaded(true)}
        onMouseDown={handleMouseDown}
        onMouseUp={clearPressTimer}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onDragStart={clearPressTimer}
        onZoomStart={clearPressTimer}
        onContextMenu={handleContextMenu}
      >
        <NavigationControl position="bottom-right" showCompass={false} />
        {pin && (
          <Marker longitude={pin.lng} latitude={pin.lat} anchor="bottom" color="#d6a74f" />
        )}
      </MapGL>
      {!mapLoaded && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-b from-zinc-900/70 to-black/80">
          <span className="text-sm text-zinc-400">Loading map…</span>
        </div>
      )}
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
    </div>
  );
}
