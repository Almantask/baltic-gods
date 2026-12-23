import { mix, seededRandom, smooth } from "./day";

/**
 * Draws the landscape once, as masks for the land shader: three far ridges in
 * the red, green and blue channels, then the near ground with its oak and pines.
 */

const WIDTH = 4096;
const UNIT = 1024;
const RIDGE_HEIGHT = 512;
const OAK_X = 1.28;
const TAU = Math.PI * 2;

export interface Silhouettes {
  ridges: HTMLCanvasElement;
  foreground: HTMLCanvasElement;
}

type Random = () => number;
type Profile = (x: number) => number;

const wave = (x: number, seed: number) =>
  Math.sin(x * 1.7 + seed) * 0.5 +
  Math.sin(x * 3.9 + seed * 2.3) * 0.3 +
  Math.sin(x * 9.1 + seed * 5.1) * 0.12;

const nextTask = () => new Promise<void>((resolve) => setTimeout(resolve));

function blackCanvas(height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas is not available");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, WIDTH, height);
  return { canvas, ctx };
}

function spruce(ctx: CanvasRenderingContext2D, random: Random, x: number, y: number, height: number) {
  const tiers = Math.max(5, Math.floor(height / 9));
  ctx.beginPath();
  ctx.moveTo(x, y - height);
  for (const side of [1, -1]) {
    const outline: [number, number][] = [];
    for (let i = 1; i <= tiers; i++) {
      const t = i / tiers;
      const reach = height * 0.21 * t * (0.8 + random() * 0.4);
      outline.push([x + side * reach, y - height * (1 - t) + height * 0.035]);
      outline.push([x + side * reach * 0.45, y - height * (1 - t)]);
    }
    if (side < 0) outline.reverse();
    outline.forEach(([px, py]) => ctx.lineTo(px, py));
    if (side > 0) ctx.lineTo(x, y + 4);
  }
  ctx.fill();
}

function foliage(
  ctx: CanvasRenderingContext2D,
  random: Random,
  [x, y]: [number, number],
  [width, height]: [number, number],
  leaves: number,
) {
  for (let i = 0; i < leaves; i++) {
    const angle = random() * TAU;
    const reach = Math.sqrt(random());
    ctx.beginPath();
    ctx.ellipse(
      x + Math.cos(angle) * width * reach,
      y + Math.sin(angle) * height * reach,
      1.5 + random() * 5,
      1.2 + random() * 3.4,
      random() * 3,
      0,
      TAU,
    );
    ctx.fill();
  }
}

function limb(
  ctx: CanvasRenderingContext2D,
  random: Random,
  x: number,
  y: number,
  angle: number,
  length: number,
  width: number,
  depth: number,
) {
  const heading = angle + (random() - 0.5) * 0.5;
  const endX = x + Math.cos(heading) * length;
  const endY = y + Math.sin(heading) * length;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + Math.cos(angle) * length * 0.55, y + Math.sin(angle) * length * 0.55, endX, endY);
  ctx.stroke();
  if (depth < 4) foliage(ctx, random, [endX, endY], [21, 13], 9);
  if (depth === 0) return;

  const forks = depth > 5 || random() < 0.45 ? 3 : 2;
  for (let i = 0; i < forks; i++) {
    const spread = (i - (forks - 1) / 2) * (0.62 + random() * 0.32) + (random() - 0.5) * 0.3;
    const next = mix(heading + spread, -Math.PI / 2, 0.07);
    limb(ctx, random, endX, endY, next, length * (0.7 + random() * 0.16), width * (0.6 + random() * 0.1), depth - 1);
  }
}

function drawRidges(random: Random) {
  const { canvas, ctx } = blackCanvas(RIDGE_HEIGHT);
  ctx.globalCompositeOperation = "lighter";

  const ridge = (color: string, profile: Profile, floor: number) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, RIDGE_HEIGHT - floor * UNIT);
    for (let x = 0; x <= WIDTH; x += 4) ctx.lineTo(x, RIDGE_HEIGHT - profile(x / UNIT) * UNIT);
    ctx.lineTo(WIDTH, RIDGE_HEIGHT - floor * UNIT);
    ctx.fill();
  };

  const far: Profile = (x) => 0.245 + wave(x * 1.5, 1) * 0.062;
  ridge("#f00", far, 0.195);
  for (let x = 0; x < WIDTH; x += 5) {
    ctx.beginPath();
    ctx.ellipse(x, RIDGE_HEIGHT - far(x / UNIT) * UNIT, 4, 3 + random() * 5, 0, 0, TAU);
    ctx.fill();
  }

  const middle: Profile = (x) => 0.185 + wave(x * 1.3, 4) * 0.05;
  ridge("#0f0", middle, 0.06);
  for (let x = 0; x < WIDTH; x += 9 + random() * 9) {
    const top = middle(x / UNIT);
    if (top > 0.15) spruce(ctx, random, x, RIDGE_HEIGHT + 2 - top * UNIT, 20 + random() * 34);
  }

  const close: Profile = (x) => 0.1 + wave(x * 1.2, 2.2) * 0.07 - smooth(2.7, 3.2, x) * 0.2;
  ridge("#00f", close, 0);
  for (let x = 0; x < WIDTH; x += 13 + random() * 26) {
    const top = close(x / UNIT);
    if (top > 0.06 && wave(x / 200, 3) > -0.25) {
      spruce(ctx, random, x, RIDGE_HEIGHT + 4 - top * UNIT, 55 + random() * 95);
    }
  }
  return canvas;
}

const ground: Profile = (x) =>
  0.055 +
  wave(x, 7) * 0.018 +
  0.105 * Math.exp(-(((x - OAK_X) / 0.27) ** 4)) +
  smooth(2.95, 3.95, x) * 0.1 +
  0.05 * Math.exp(-(((x - 2.35) / 0.2) ** 2)) -
  smooth(2.5, 2.9, x) * 0.035 +
  smooth(3.0, 3.4, x) * 0.03;

function drawGrass(ctx: CanvasRenderingContext2D, random: Random) {
  ctx.beginPath();
  ctx.moveTo(0, UNIT);
  for (let x = 0; x <= WIDTH; x += 3) ctx.lineTo(x, UNIT - ground(x / UNIT) * UNIT);
  ctx.lineTo(WIDTH, UNIT);
  ctx.fill();
  for (let x = 0; x < WIDTH; x += 2.2) {
    const height = (4 + random() * 13) * (wave(x / 90, 1) > -0.4 ? 1 : 0.4);
    const y = UNIT + 2 - ground(x / UNIT) * UNIT;
    ctx.lineWidth = 0.8 + random();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + random() * 4, y - height * 0.6, x + (random() - 0.3) * 9, y - height);
    ctx.stroke();
  }
}

function drawPines(ctx: CanvasRenderingContext2D, random: Random) {
  for (const [at, height, lean] of [
    [3.52, 330, -60],
    [3.68, 410, -88],
    [3.83, 300, -50],
    [3.93, 450, -96],
  ]) {
    const x = at * UNIT;
    const y = UNIT + 2 - ground(at) * UNIT;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(x, y + 6);
    ctx.quadraticCurveTo(x + 12, y - height * 0.5, x + lean, y - height);
    ctx.stroke();
    for (let i = 0; i < 11; i++) {
      const t = 0.55 + i * 0.043;
      const fromX = x + lean * t * t + 8 * (1 - t);
      const fromY = y - height * t;
      const reach = (36 + random() * 58) * (i % 2 ? 1 : -1.5) * (1.25 - t * 0.5);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.quadraticCurveTo(fromX + reach * 0.5, fromY - 6, fromX + reach, fromY - 20);
      ctx.stroke();
      foliage(ctx, random, [fromX + reach, fromY - 23], [38, 11], 85);
      foliage(ctx, random, [fromX + reach * 0.5, fromY - 17], [27, 9], 44);
    }
  }
}

/** Yields between trees so building the land never blocks scrolling or typing. */
export async function drawSilhouettes(isCancelled: () => boolean): Promise<Silhouettes | null> {
  const random = seededRandom(41);
  await nextTask();
  if (isCancelled()) return null;
  const ridges = drawRidges(random);

  await nextTask();
  if (isCancelled()) return null;
  const { canvas: foreground, ctx } = blackCanvas(UNIT);
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  ctx.lineCap = "round";
  drawGrass(ctx, random);

  const x = OAK_X * UNIT;
  const y = UNIT - ground(OAK_X) * UNIT + 8;
  ctx.beginPath();
  ctx.moveTo(x - 62, y + 12);
  ctx.quadraticCurveTo(x - 24, y - 10, x - 21, y - 88);
  ctx.lineTo(x + 20, y - 88);
  ctx.quadraticCurveTo(x + 25, y - 8, x + 74, y + 14);
  ctx.fill();
  for (const [angle, length, width] of [
    [-2.55, 84, 21],
    [-2.0, 92, 24],
    [-1.5, 96, 26],
    [-1.05, 90, 24],
    [-0.52, 84, 20],
  ]) {
    await nextTask();
    if (isCancelled()) return null;
    limb(ctx, random, x + Math.cos(angle) * 8, y - 82, angle, length, width, 6);
  }

  await nextTask();
  if (isCancelled()) return null;
  drawPines(ctx, random);
  return { ridges, foreground };
}
