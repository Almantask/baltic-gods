import { SKY_GODS, clamp, hourAt, mix, smooth, type HourState, type Rgb } from "./day";
import { LAND_SHADER, SKY_SHADER, createShaderLayer, type ShaderLayer } from "./shaders";
import { drawSilhouettes } from "./silhouettes";

const NARROW_SCREEN = 820;
/** The sky is soft, so it is drawn smaller than the land and scaled up. */
const SKY_SCALE = 0.62;
/** Each cut in quality halves the number of pixels. */
const QUALITY_STEP = Math.SQRT1_2;

export interface SkyScene {
  setMotion: (on: boolean) => void;
  destroy: () => void;
}

interface SkySceneOptions {
  /** Fixed backdrop holding the `data-part` layers. */
  host: HTMLElement;
  /** Scrolling content whose `data-hour` sections set the time of day. */
  road: HTMLElement;
  motion: boolean;
}

const css = (color: Rgb) => `rgb(${color.map((v) => Math.round(v * 255)).join(" ")})`;

/** Runs the day behind the page: scroll position is the clock. */
export function mountSkyScene({ host, road, motion }: SkySceneOptions): SkyScene {
  const part = (name: string) => host.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
  const orb = part("orb");
  const sun = part("sun");
  const iron = part("iron");
  const disc = part("disc");
  const moon = part("moon");
  const gods = SKY_GODS.map((god) => ({ ...god, img: part(god.slug) as HTMLImageElement }));
  const sections = Array.from(road.querySelectorAll<HTMLElement>("[data-hour]")).sort(
    (a, b) => Number(a.dataset.hour) - Number(b.dataset.hour),
  );
  const ground = road.querySelector<HTMLElement>("[data-underground]");
  const page = document.documentElement;

  let layers: { sky: ShaderLayer; land: ShaderLayer } | null = null;
  let destroyed = false;
  let marks: number[] = [];
  let groundTop = Infinity;
  let width = 1;
  let height = 1;
  let quality = 1;
  let frames = 0;
  let frameTime = 0;
  let timeBeforeCut = 0;
  let qualitySettled = false;

  let clock = 0;
  let time = 40;
  let last = 0;
  let stale = true;
  let scrim = "";
  let request = 0;

  let flash = 0;
  let nextStrike = 0.5;
  let boltX = 0.5;
  let boltSeed = 1;

  const sizeLayers = () => {
    if (!layers) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
    layers.sky.resize(width * ratio * SKY_SCALE, height * ratio * SKY_SCALE);
    layers.land.resize(width * ratio, height * ratio);
    stale = true;
  };

  const measure = () => {
    if (host.clientWidth !== width || host.clientHeight !== height) {
      width = host.clientWidth || 1;
      height = host.clientHeight || 1;
      sizeLayers();
    }
    marks = sections.map((section) => {
      const box = section.getBoundingClientRect();
      return box.top + window.scrollY + box.height / 2 - height / 2;
    });
    marks[0] = 0;
    groundTop = ground ? ground.getBoundingClientRect().top + window.scrollY : Infinity;
    stale = true;
  };

  const clockAt = (scroll: number) => {
    let i = 0;
    while (i < marks.length - 2 && scroll > marks[i + 1]) i++;
    return clamp(i + (scroll - marks[i]) / (marks[i + 1] - marks[i]), 0, marks.length - 1);
  };

  const strike = (dt: number, storm: number) => {
    if (!motion) {
      flash = storm > 0.75 ? 0.55 : 0;
      boltX = 0.3;
      boltSeed = 12;
      return;
    }
    flash *= Math.exp(-dt * 2.6);
    if (storm < 0.4) nextStrike = 0.5;
    if (storm <= 0.75) return;
    nextStrike -= dt;
    if (nextStrike < 0) {
      // Well under the three flashes a second that can trigger seizures.
      flash = 1;
      nextStrike = 4.5 + Math.random() * 4;
      boltX = 0.12 + Math.random() * 0.36;
      boltSeed = Math.random() * 90;
    }
  };

  const drawLayers = (state: HourState, sunX: number) => {
    if (!layers) {
      host.style.background = `linear-gradient(${css(state.skyTop)}, ${css(state.skyMid)} 48%, ${css(state.horizon)} 80%, ${css(state.landNear)} 80%)`;
      return;
    }
    const aspect = width / height;
    const oakOffset = Math.max(0, 1.28 - 0.7 * aspect);
    const pan = (state.pan / 2.2) * Math.max(0.4, Math.min(2.2, 4 - aspect - oakOffset));
    for (const layer of [layers.sky, layers.land]) {
      layer.set("R", [layer.canvas.width, layer.canvas.height]);
      layer.set("sun", [sunX, state.sunY]);
      layer.set("T", time);
      layer.set("cov", state.cloud);
      layer.set("storm", state.storm);
      layer.set("night", state.night);
      layer.set("flash", flash);
      layer.set("rays", state.rays);
      layer.set("pan", pan);
      layer.set("sea", state.sea);
      layer.set("off", oakOffset);
      layer.set("bolt", boltX);
      layer.set("cw", boltSeed);
      layer.set("cTop", state.skyTop);
      layer.set("cMid", state.skyMid);
      layer.set("cHor", state.horizon);
      layer.set("cSun", state.sunGlow);
      layer.set("cLit", state.cloudLit);
      layer.set("cDark", state.cloudDark);
      layer.set("lFar", state.landFar);
      layer.set("lNear", state.landNear);
      layer.draw();
    }
  };

  const drawFigures = (state: HourState, sunX: number) => {
    const small = mix(1, 0.36, smooth(7.3, 8, clock));
    orb.style.transform = `translate(${sunX * width}px, ${(1 - state.sunY) * height}px) scale(${small})`;
    sun.style.opacity = String(smooth(6.5, 6.25, clock) * clamp(1 - state.storm * 1.15));
    iron.style.opacity = String(state.iron);
    moon.style.opacity = String(smooth(6.55, 6.72, clock) * 0.95);
    disc.style.fill = css([mix(state.sunGlow[0], 1, 0.7), mix(state.sunGlow[1], 1, 0.7), mix(state.sunGlow[2], 1, 0.7)]);

    for (const { hour, img } of gods) {
      const away = clock - hour;
      const distance = Math.abs(away);
      // Paintings load as their hour comes near, not all at once.
      if (distance < 1.6 && !img.src && img.dataset.src) img.src = img.dataset.src;
      const visible = smooth(0.62, 0.16, distance);
      img.style.opacity = String(visible * (width < NARROW_SCREEN ? 0.85 : 0.97));
      if (visible > 0) {
        img.style.transform = `translateY(${(8 - away * 14).toFixed(2)}vh) scale(${(1 + away * 0.05).toFixed(3)})`;
      }
    }

    // Text scrims and the header take their tint from the sky of the hour.
    const tint = state.skyTop.map((v, i) => Math.round(mix(v, state.skyMid[i], 0.12) * 140)).join(", ");
    if (tint !== scrim) page.style.setProperty("--scrim", (scrim = tint));
  };

  /**
   * Lowers the resolution, never the scene, on machines that cannot keep up.
   * A cut that brings no speed is undone: the browser, not the drawing, set the pace.
   */
  const watchSpeed = (elapsed: number) => {
    if (qualitySettled || elapsed > 0.4) return;
    frames += 1;
    frameTime += elapsed;
    if (frames < 40) return;
    const average = frameTime / frames;
    frames = 0;
    frameTime = 0;
    if (average < 0.03) return;
    if (timeBeforeCut && average > timeBeforeCut * 0.9) {
      quality /= QUALITY_STEP;
      qualitySettled = true;
    } else if (quality < 0.4) {
      qualitySettled = true;
      return;
    } else {
      timeBeforeCut = average;
      quality *= QUALITY_STEP;
    }
    sizeLayers();
  };

  const frame = (now: number) => {
    request = requestAnimationFrame(frame);
    const elapsed = last ? (now - last) / 1000 : 0;
    last = now;
    if (window.scrollY > groundTop + 40) return;

    const goal = clockAt(window.scrollY);
    const step = goal - clock;
    if (!motion && !stale && Math.abs(step) < 1e-4) return;
    clock = motion ? clock + step * Math.min(1, Math.min(0.2, elapsed) * 5) : goal;
    stale = false;

    const dt = Math.min(0.05, elapsed);
    if (motion) {
      time += dt;
      if (layers) watchSpeed(elapsed);
    }
    const state = hourAt(clock);
    strike(dt, state.storm);
    const sunX = width < height ? mix(state.sunX, 0.5, 0.6) : state.sunX;
    drawLayers(state, sunX);
    drawFigures(state, sunX);
  };

  const dropLayers = () => {
    layers?.sky.destroy();
    layers?.land.destroy();
    layers = null;
    stale = true;
  };

  const raiseLand = async () => {
    const silhouettes = await drawSilhouettes(() => destroyed);
    if (!silhouettes || destroyed) return;
    const sky = createShaderLayer(SKY_SHADER, false);
    const land = createShaderLayer(LAND_SHADER, true);
    if (!sky || !land) {
      sky?.destroy();
      land?.destroy();
      return;
    }
    land.texture("ridges", 0, silhouettes.ridges, land.gl.RGB);
    land.texture("foreground", 1, silhouettes.foreground, land.gl.LUMINANCE);
    for (const layer of [sky, land]) layer.canvas.addEventListener("webglcontextlost", dropLayers, { once: true });
    layers = { sky, land };
    sizeLayers();
    part("sky").append(sky.canvas);
    part("land").append(land.canvas);
    host.dataset.ready = "true";
  };

  const observer = new ResizeObserver(measure);
  observer.observe(host);
  observer.observe(road);
  measure();
  clock = clockAt(window.scrollY);
  request = requestAnimationFrame(frame);
  // Without canvas or WebGL the page keeps its gradient sky.
  raiseLand().catch(dropLayers);

  return {
    setMotion(on) {
      motion = on;
      stale = true;
    },
    destroy() {
      destroyed = true;
      cancelAnimationFrame(request);
      observer.disconnect();
      dropLayers();
      delete host.dataset.ready;
      page.style.removeProperty("--scrim");
    },
  };
}
