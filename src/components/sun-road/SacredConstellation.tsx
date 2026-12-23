"use client";

import { useEffect, useRef } from "react";
import styles from "./sun-road.module.css";

type Point = readonly [number, number];

interface SacredConstellationProps {
  /** Latitude and longitude of every place. */
  points: readonly Point[];
  label: string;
}

/** A degree of longitude is this much shorter than one of latitude at 56° N. */
const LONGITUDE_SCALE = 0.56;
const MARGIN = 30;

function drawConstellation(canvas: HTMLCanvasElement, points: readonly Point[]) {
  const ctx = canvas.getContext("2d");
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!ctx || !width || !points.length) return;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.scale(ratio, ratio);

  const latitudes = points.map(([lat]) => lat);
  const longitudes = points.map(([, lng]) => lng);
  const south = Math.min(...latitudes);
  const north = Math.max(...latitudes);
  const west = Math.min(...longitudes);
  const east = Math.max(...longitudes);
  const scale = Math.min(
    (width - MARGIN * 2) / ((east - west) * LONGITUDE_SCALE),
    (height - MARGIN * 2) / (north - south),
  );
  const stars = points.map(([lat, lng]): Point => [
    width / 2 + (lng - (west + east) / 2) * LONGITUDE_SCALE * scale,
    height / 2 - (lat - (south + north) / 2) * scale,
  ]);

  // Join each place to its two nearest neighbours.
  ctx.strokeStyle = "rgba(190, 212, 255, 0.3)";
  ctx.lineWidth = 1;
  stars.forEach(([x, y], i) => {
    stars
      .map(([sx, sy], j) => ({ sx, sy, j, distance: Math.hypot(sx - x, sy - y) }))
      .filter((star) => star.j !== i && star.distance < width * 0.2)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2)
      .forEach(({ sx, sy }) => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      });
  });

  stars.forEach(([x, y], i) => {
    const size = 9 + ((i * 7) % 5) * 2.5;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, size);
    glow.addColorStop(0, "#fff6dc");
    glow.addColorStop(0.18, "#ffd078");
    glow.addColorStop(0.4, "rgba(255, 130, 40, 0.38)");
    glow.addColorStop(1, "rgba(255, 90, 20, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - size, y - size, size * 2, size * 2);
  });
}

/** Every sacred place at its true coordinates, drawn as stars. */
export function SacredConstellation({ points, label }: SacredConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => drawConstellation(canvas, points));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [points]);

  return <canvas ref={canvasRef} role="img" aria-label={label} className={styles.constellation} />;
}
