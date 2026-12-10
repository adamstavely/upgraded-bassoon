// The build-up timeline, mirroring .eo-anim in docs/.vitepress/theme/styles/base.css:
//   .s   eo-build: step i starts at i x stagger, lasts `step`, rises from translateY(rise)
//   .arc eo-arc:   starts at n x stagger + 0.9 x step, lasts `arc`, slides from (12px, 6px)
// Both use cubic-bezier(0.25, 0.7, 0.25, 1) over opacity 0 -> 1.
import {
  siteTiming,
  timingKeys,
  type TunerIllustration,
  type TunerStep,
  type TunerTiming,
} from "./tuner-data";

/** WCAG 2.2.2: motion that starts automatically must finish within five seconds. */
export const buildLimitMs = 5000;
/** The preview clears over this tail of each timeline loop so the wrap back to 0 is seamless. */
export const loopClearMs = 400;
export const arcOffset = Object.freeze({ x: 12, y: 6 });

function bezierAxis(t: number, p1: number, p2: number): number {
  const u = 1 - t;
  return 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t;
}

/** cubic-bezier(0.25, 0.7, 0.25, 1), solved for x by bisection. */
export function ease(progress: number): number {
  if (progress <= 0) return 0;
  if (progress >= 1) return 1;
  let low = 0;
  let high = 1;
  for (let index = 0; index < 32; index += 1) {
    const mid = (low + high) / 2;
    if (bezierAxis(mid, 0.25, 0.25) < progress) low = mid;
    else high = mid;
  }
  return bezierAxis((low + high) / 2, 0.7, 1);
}

export function readTiming(values: Readonly<Record<string, unknown>>): TunerTiming {
  const read = (key: keyof TunerTiming) => {
    const value = values[`timing.${key}`];
    return typeof value === "number" && Number.isFinite(value) ? value : siteTiming[key];
  };
  return { arc: read("arc"), rise: read("rise"), stagger: read("stagger"), step: read("step") };
}

/** Length of the build-up in ms; the same formula export.py writes into data-total. */
export function buildTotalMs(illustration: TunerIllustration, timing: TunerTiming, arc: boolean): number {
  const last = illustration.lastStep * timing.stagger;
  return Math.round(last + (arc ? timing.step * 0.9 + timing.arc : timing.step));
}

export type GroupFrame = Readonly<{ opacity: number; x: number; y: number }>;

export function groupFrame(
  step: TunerStep,
  timeMs: number,
  timing: TunerTiming,
  lastStep: number,
): GroupFrame {
  if (step === null) return { opacity: 1, x: 0, y: 0 };
  if (step === "arc") {
    const start = lastStep * timing.stagger + timing.step * 0.9;
    const eased = ease(timing.arc > 0 ? (timeMs - start) / timing.arc : 1);
    return { opacity: eased, x: arcOffset.x * (1 - eased), y: arcOffset.y * (1 - eased) };
  }
  const eased = ease(timing.step > 0 ? (timeMs - step * timing.stagger) / timing.step : 1);
  return { opacity: eased, x: 0, y: timing.rise * (1 - eased) };
}

/** Fade applied to the whole drawing in the last `loopClearMs` of the timeline loop. */
export function loopFade(timeMs: number, durationMs: number): number {
  const clear = Math.min(loopClearMs, durationMs / 4);
  if (clear <= 0) return 1;
  return Math.max(0, Math.min(1, (durationMs - timeMs) / clear));
}

/** The animation.json entry for this timing: only the keys that differ from the site defaults. */
export function timingEntry(
  illustration: TunerIllustration,
  timing: TunerTiming,
  arc: boolean,
): string {
  const changed: Partial<Record<keyof TunerTiming, number>> = {};
  for (const key of timingKeys) {
    if (key === "arc" && !arc) continue;
    if (timing[key] !== siteTiming[key]) changed[key] = timing[key];
  }
  return `${JSON.stringify(illustration.name)}: ${JSON.stringify(changed).replace(/([:,])/g, "$1 ").replace(/^\{(.+)\}$/, "{ $1 }")}`;
}
