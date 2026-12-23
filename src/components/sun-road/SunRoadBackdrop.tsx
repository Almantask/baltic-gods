"use client";

import { useEffect, useRef } from "react";
import { withBasePath } from "@/lib/deity-visuals";
import { SKY_GODS } from "./day";
import { mountSkyScene, type SkyScene } from "./sky-scene";
import styles from "./sun-road.module.css";

const ENGRAVED = {
  viewBox: "-110 -110 220 220",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const steps = (count: number) => Array.from({ length: count }, (_, i) => i);

/**
 * Wrought-iron sun. An ornament: its parts carry no claim about any symbol.
 * Two separate drawings, so the browser can turn them without repainting.
 */
function IronSun() {
  return (
    <>
      <svg {...ENGRAVED} className={styles.spin}>
        {steps(16).map((i) => (
          <g key={i} transform={`rotate(${i * 22.5})`}>
            {i % 2 ? (
              <path d="M0-27c7-7-7-13 0-20s-7-13 0-20 0-6 0-9" />
            ) : (
              <>
                <path d="M0-27V-80M-5-60 0-68 5-60M0-97l5.5 8.5L0-80l-5.5-8.5z" />
                <circle r="1.8" cy="-101" fill="currentColor" />
              </>
            )}
          </g>
        ))}
        <circle r="26" />
        <circle r="23.5" strokeWidth="0.6" />
      </svg>
      <svg {...ENGRAVED} className={styles.spinBack}>
        {steps(8).map((i) => (
          <path key={i} transform={`rotate(${i * 45})`} d="M0-3c8-6 8-14 0-20-8 6-8 14 0 20z" />
        ))}
        <circle r="104" strokeWidth="0.5" />
        {steps(48).map((i) => (
          <path key={i} transform={`rotate(${i * 7.5})`} d="M0-104v-3" />
        ))}
        <circle r="3" fill="currentColor" />
      </svg>
    </>
  );
}

function CrescentMoon() {
  return (
    <>
      <path d="M34-46A56 56 0 1 0 34 46 44 44 0 1 1 34-46z" fill="#f4f7ff" stroke="none" />
      <g strokeWidth="0.9" opacity="0.85">
        {steps(24).map((i) => (
          <path
            key={i}
            transform={`rotate(${i * 15})`}
            d={i % 2 ? "M0-68v-10" : "M0-68v-18M0-98l3.5 6L0-86l-3.5-6z"}
          />
        ))}
        <circle r="64" />
      </g>
    </>
  );
}

interface SunRoadBackdropProps {
  roadRef: React.RefObject<HTMLElement | null>;
  motion: boolean;
}

/** The fixed sky, gods and land that the home page scrolls through. */
export function SunRoadBackdrop({ roadRef, motion }: SunRoadBackdropProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SkyScene | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const road = roadRef.current;
    if (!host || !road || typeof ResizeObserver === "undefined") return;
    const scene = mountSkyScene({ host, road, motion: false });
    sceneRef.current = scene;
    return () => {
      sceneRef.current = null;
      scene.destroy();
    };
  }, [roadRef]);

  useEffect(() => {
    sceneRef.current?.setMotion(motion);
  }, [motion]);

  return (
    <div ref={hostRef} className={styles.backdrop} aria-hidden="true">
      <div data-part="sky" className={styles.layer} />
      <div data-part="orb" className={styles.orb}>
        <div data-part="sun">
          <svg viewBox="-110 -110 220 220">
            <circle data-part="disc" r="27" fill="#fff6d8" />
          </svg>
          <div data-part="iron" className={styles.iron}>
            <IronSun />
          </div>
        </div>
        <svg {...ENGRAVED} data-part="moon" className={styles.moon}>
          <CrescentMoon />
        </svg>
      </div>
      {SKY_GODS.map(({ slug, x }) => (
        // eslint-disable-next-line @next/next/no-img-element -- the scene sets src as each god's hour nears
        <img
          key={slug}
          data-part={slug}
          data-src={withBasePath(`/images/sun-road/${slug}.webp`)}
          alt=""
          decoding="async"
          className={styles.god}
          style={{ left: `${x * 100}%` }}
        />
      ))}
      <div data-part="land" className={styles.layer} />
    </div>
  );
}
