// One frame of the build-up as SVG markup. The canvas preview and the PNG export both draw
// this same string, so what you tune is what you export.
import type { ToolcraftProductSceneBoundsProvider, ToolcraftSceneRect } from "@/toolcraft/runtime";

import {
  arcIllustrationNames,
  findIllustration,
  type TunerIllustration,
  type TunerTheme,
  type TunerTiming,
} from "./tuner-data";
import { groupFrame, loopFade, readTiming } from "./tuner-timing";

/** Room around the drawing for the largest rise (40) and the arc's slide-in (12, 6). */
export const scenePad = 40;
const sceneFill = 0.84;

type ReadonlyToolcraftState = Parameters<ToolcraftProductSceneBoundsProvider>[0]["state"];

export type TunerFrameInput = Readonly<{
  arc: boolean;
  durationMs: number;
  illustration: TunerIllustration;
  theme: TunerTheme;
  timeMs: number;
  timing: TunerTiming;
}>;

export function readTheme(value: unknown): TunerTheme {
  return value === "light" ? "light" : "dark";
}

export function readFrameInput(state: ReadonlyToolcraftState, timeSeconds: number): TunerFrameInput {
  const values = state.values as Readonly<Record<string, unknown>>;
  const illustration = findIllustration(values["tuner.illustration"]);
  const durationSeconds = state.timeline.durationSeconds;
  const loopSeconds =
    durationSeconds > 0 ? ((timeSeconds % durationSeconds) + durationSeconds) % durationSeconds : 0;
  return {
    arc: arcIllustrationNames.includes(illustration.name),
    durationMs: durationSeconds * 1000,
    illustration,
    theme: readTheme(values["tuner.theme"]),
    timeMs: loopSeconds * 1000,
    timing: readTiming(values),
  };
}

export function sceneSize(illustration: TunerIllustration) {
  return { height: illustration.height + scenePad * 2, width: illustration.width + scenePad * 2 };
}

/** The drawing, scaled to fit the artboard and centred on the world origin. */
export function getTunerSceneRect(state: ReadonlyToolcraftState): ToolcraftSceneRect {
  const values = state.values as Readonly<Record<string, unknown>>;
  const size = sceneSize(findIllustration(values["tuner.illustration"]));
  const canvas = state.canvas.size;
  const scale = Math.min((canvas.width * sceneFill) / size.width, (canvas.height * sceneFill) / size.height);
  // Even sizes keep the centred rectangle on whole pixels, so exports never round outward.
  const width = 2 * Math.round((size.width * scale) / 2);
  const height = 2 * Math.round((size.height * scale) / 2);
  return { height, width, x: -width / 2, y: -height / 2 };
}

function round(value: number): string {
  return String(Math.round(value * 1000) / 1000);
}

export type TunerGroupFrame = Readonly<{
  key: string;
  markup: string;
  opacity: string;
  transform: string;
}>;

export function frameGroups(input: TunerFrameInput): readonly TunerGroupFrame[] {
  const groups = input.theme === "light" ? input.illustration.light : input.illustration.dark;
  return groups.map((group, index) => {
    const frame = groupFrame(group.step, input.timeMs, input.timing, input.illustration.lastStep);
    return {
      key: `${index}:${String(group.step)}`,
      markup: group.markup,
      opacity: round(frame.opacity),
      transform: `translate(${round(frame.x)} ${round(frame.y)})`,
    };
  });
}

export function frameOpacity(input: TunerFrameInput): string {
  return round(loopFade(input.timeMs, input.durationMs));
}

export function viewBox(illustration: TunerIllustration): string {
  const size = sceneSize(illustration);
  return `${-scenePad} ${-scenePad} ${size.width} ${size.height}`;
}

/** A standalone SVG document for the frame, `width` x `height` pixels. */
export function frameSvg(input: TunerFrameInput, width: number, height: number): string {
  const body = frameGroups(input)
    .map((group) => `<g opacity="${group.opacity}" transform="${group.transform}">${group.markup}</g>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox(input.illustration)}" width="${Math.max(1, Math.round(width))}" height="${Math.max(1, Math.round(height))}"><g opacity="${frameOpacity(input)}">${body}</g></svg>`;
}
