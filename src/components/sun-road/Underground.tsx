"use client";

import { useEffect, useRef } from "react";
import { clamp, mix, seededRandom } from "./day";
import styles from "./sun-road.module.css";

function drawRoots(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!ctx || !width || !height) return;
  canvas.width = width;
  canvas.height = height;
  ctx.lineCap = "round";
  const random = seededRandom(9);

  const root = (x: number, y: number, angle: number, length: number, thickness: number, depth: number) => {
    const heading = angle + (random() - 0.5) * 0.55;
    const endX = x + Math.cos(heading) * length;
    const endY = y + Math.sin(heading) * length;
    const deep = clamp(y / height);
    ctx.strokeStyle = `rgba(${Math.round(mix(92, 48, deep))}, ${Math.round(mix(54, 26, deep))}, ${Math.round(mix(34, 18, deep))}, ${0.95 - deep * 0.6})`;
    ctx.lineWidth = thickness;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(angle) * length * 0.6, y + Math.sin(angle) * length * 0.6, endX, endY);
    ctx.stroke();
    if (depth === 0) return;
    const forks = random() < 0.5 ? 2 : 3;
    for (let i = 0; i < forks; i++) {
      const next = mix(heading + (random() - 0.5) * 1.5, Math.PI / 2, 0.16);
      root(endX, endY, next, length * (0.72 + random() * 0.22), thickness * 0.66, depth - 1);
    }
  };

  for (const [at, thickness] of [
    [0.5, 26],
    [0.46, 18],
    [0.55, 20],
    [0.4, 11],
    [0.62, 12],
  ]) {
    root(width * at, -20, Math.PI / 2 + (0.5 - at) * -5.5, height * 0.15, thickness, 6);
  }
}

/** Oak roots reaching down from the surface. */
export function OakRoots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => drawRoots(canvas));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={styles.roots} />;
}

interface Spark {
  x: number;
  y: number;
  speed: number;
  size: number;
  phase: number;
  life: number;
}

const MAX_SPARKS = 110;

/** Sparks from Gabija's hearth. Runs only while on screen and motion is on. */
export function HearthSparks({ motion }: { motion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motion || typeof IntersectionObserver === "undefined") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let request = 0;
    let last = 0;
    let sparks: Spark[] = [];

    const frame = (now: number) => {
      request = requestAnimationFrame(frame);
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
      }
      const { width, height } = canvas;
      // Measured in 60ths of a second, so sparks rise at one speed on any screen.
      const step = last ? Math.min(3, (now - last) / 16.7) : 1;
      last = now;
      if (sparks.length < MAX_SPARKS) {
        sparks.push({
          x: width * (0.08 + Math.random() * 0.4),
          y: height * (0.55 + Math.random() * 0.45),
          speed: 0.5 + Math.random() * 1.5,
          size: Math.random() * 1.9 + 0.5,
          phase: Math.random() * 9,
          life: 1,
        });
      }
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      sparks = sparks.filter((spark) => {
        spark.y -= spark.speed * step;
        spark.x += Math.sin(spark.y * 0.012 + spark.phase) * 0.7 * step;
        spark.life -= 0.0021 * step;
        if (spark.life <= 0 || spark.y <= 0) return false;
        ctx.fillStyle = `rgba(255, ${Math.round(120 + spark.life * 110)}, ${Math.round(50 * spark.life)}, ${spark.life * 0.95})`;
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
        ctx.fill();
        return true;
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request);
      last = 0;
      if (entry.isIntersecting) request = requestAnimationFrame(frame);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [motion]);

  return <canvas ref={canvasRef} aria-hidden="true" className={styles.sparks} />;
}
