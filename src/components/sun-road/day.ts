/**
 * The day that the home page travels through: one keyframe per section that
 * carries a `data-hour` attribute, blended as the reader scrolls.
 */

export type Rgb = readonly [number, number, number];

export const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (from: number, to: number, x: number) => {
  const t = clamp((x - from) / (to - from));
  return t * t * (3 - 2 * t);
};

/** Small seeded generator, so the landscape is the same on every visit. */
export function seededRandom(seed: number) {
  let state = seed | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLOR_KEYS = [
  "skyTop",
  "skyMid",
  "horizon",
  "sunGlow",
  "cloudLit",
  "cloudDark",
  "landFar",
  "landNear",
] as const;

const LEVEL_KEYS = [
  "sunX",
  "sunY",
  "cloud",
  "storm",
  "night",
  "pan",
  "sea",
  "rays",
  "iron",
] as const;

type ColorKey = (typeof COLOR_KEYS)[number];
type LevelKey = (typeof LEVEL_KEYS)[number];
export type HourState = Record<ColorKey, Rgb> & Record<LevelKey, number>;

const hexToRgb = (hex: string): Rgb => [
  parseInt(hex.slice(1, 3), 16) / 255,
  parseInt(hex.slice(3, 5), 16) / 255,
  parseInt(hex.slice(5, 7), 16) / 255,
];

function hour(colors: string, levels: number[]): HourState {
  const palette = colors.split(" ").map(hexToRgb);
  return Object.fromEntries([
    ...COLOR_KEYS.map((key, i) => [key, palette[i]]),
    ...LEVEL_KEYS.map((key, i) => [key, levels[i]]),
  ]) as HourState;
}

// Colours follow COLOR_KEYS, levels follow LEVEL_KEYS.
const DAY: HourState[] = [
  /* 0 first light */ hour("#16264f #7d5a86 #ff9d5c #ff8a48 #ffb387 #39406b #5a4a6b #0c1022", [0.7, 0.27, 0.5, 0, 0.25, 0, 0, 0.5, 1]),
  /* 1 Saulė */ hour("#2a4f86 #e89a6a #ffd27a #ffb14e #ffe0a8 #8a5f74 #8a6a62 #1a1a26", [0.7, 0.66, 0.55, 0, 0, 1.55, 0, 1, 1]),
  /* 2 Dievas */ hour("#0f4f94 #3f8cc4 #cfe4e2 #fff0c0 #ffffff #7fa6c4 #6f94a0 #17301f", [0.47, 0.88, 0.54, 0, 0, 1.68, 0, 0.5, 1]),
  /* 3 Perkūnas */ hour("#10161f #2b3843 #7d8468 #8a937a #6d7a80 #151c25 #2c3a3c #080c0d", [0.62, 0.78, 0.95, 1, 0, 1.72, 0, 0, 0.12]),
  /* 4 Laima */ hour("#2f6a94 #d9b87a #ffe2a0 #ffd074 #fff0cc #8d8a8c #8c8a62 #1b2c17", [0.4, 0.74, 0.58, 0.1, 0, 1.76, 0, 1, 1]),
  /* 5 Žemyna */ hour("#2b5480 #e0a45c #ffcf78 #ffb748 #ffe3b0 #8c6a5c #8e7446 #22260f", [0.49, 0.68, 0.52, 0, 0, 1.8, 0.2, 0.9, 1]),
  /* 6 stories, sunset over the sea */ hour("#2a2257 #b8456a #ff8238 #ff7a30 #ff9f78 #4c2a5c #5c2f56 #120a1e", [0.5, 0.245, 0.58, 0, 0.15, 2.2, 1, 0.7, 1]),
  /* 7 Mėnulis */ hour("#050a20 #10244c #2c4d78 #9fbbe8 #58719c #0a1430 #122242 #03060f", [0.3, 0.66, 0.46, 0, 1, 1.84, 1, 0.25, 0]),
  /* 8 sacred places */ hour("#030715 #0a1836 #1d3860 #7f9fd4 #31466e #060d22 #0c1a34 #02040b", [0.43, 0.88, 0.2, 0, 1, 1.8, 1, 0, 0]),
];

export function hourAt(clock: number): HourState {
  const i = Math.min(DAY.length - 2, Math.max(0, Math.floor(clock)));
  const from = DAY[i];
  const to = DAY[i + 1];
  const t = smooth(0, 1, clock - i);
  const state: Partial<Record<ColorKey, Rgb>> & Partial<Record<LevelKey, number>> = {};
  for (const key of COLOR_KEYS) {
    const a = from[key];
    const b = to[key];
    state[key] = [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  }
  for (const key of LEVEL_KEYS) state[key] = mix(from[key], to[key], t);
  return state as HourState;
}

/** Gods who stand in the sky behind the hills: their hour, and where they stand. */
export const SKY_GODS = [
  { slug: "saule", hour: 1, x: 0.7 },
  { slug: "dievas", hour: 2, x: 0.29 },
  { slug: "perkunas", hour: 3, x: 0.7 },
  { slug: "laima", hour: 4, x: 0.28 },
  { slug: "zemyna", hour: 5, x: 0.71 },
  { slug: "menulis", hour: 7, x: 0.3 },
] as const;
