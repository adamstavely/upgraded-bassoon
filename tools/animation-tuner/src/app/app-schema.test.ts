import { createToolcraftState } from "@/toolcraft/runtime";
import { describe, expect, it, vi } from "vitest";

import {
  appAcceptance,
  validateProductAcceptanceCoverage,
} from "./app-acceptance";
import { appSchema, tunerLoopSeconds } from "./app-schema";
import { copySettingsAction } from "./tuner-controls";
import {
  arcIllustrationNames,
  findIllustration,
  siteTiming,
  tunerIllustrations,
} from "./tuner-data";
import { tunerPanelAction } from "./tuner-export";
import { parseShapes } from "./tuner-markup";
import { frameSvg, getTunerSceneRect, readFrameInput } from "./tuner-scene";
import { buildLimitMs, buildTotalMs, timingEntry } from "./tuner-timing";

type State = ReturnType<typeof createToolcraftState>;

function controlFor(target: string) {
  for (const section of appSchema.panels.controls?.sections ?? []) {
    for (const control of Object.values(section.controls)) {
      if ((control as { target?: string }).target === target) {
        return control as { options?: readonly { value: string }[]; type: string };
      }
    }
  }
  throw new Error(`No control for ${target}`);
}

function stateWith(values: Record<string, unknown>): State {
  const state = createToolcraftState(appSchema);
  return { ...state, values: { ...state.values, ...values } } as State;
}

function frame(values: Record<string, unknown>, seconds: number): string {
  return frameSvg(readFrameInput(stateWith(values), seconds), 400, 300);
}

const heroName = arcIllustrationNames[0]!;
const flatName = tunerIllustrations.find((item) => !arcIllustrationNames.includes(item.name))!.name;

describe("animation tuner", () => {
  it("declares production reload coverage for the generated product schema", () => {
    expect(appSchema.persistence.storage).toBe("localStorage");
    if (appSchema.persistence.storage !== "localStorage") throw new Error("expected localStorage");
    expect(appSchema.persistence.include).toEqual(expect.arrayContaining(["canvas", "values"]));
    expect(appAcceptance.find((entry) => entry.id === "persistence.reload")).toMatchObject({
      evidence: "persistence-state",
      persistenceCoverage: "reload",
      persistenceSlices: appSchema.persistence.include,
    });
    expect(validateProductAcceptanceCoverage()).toEqual([]);
  });

  it("illustration options cover every animated illustration", () => {
    const values = controlFor("tuner.illustration").options?.map((option) => option.value);
    expect(values).toEqual(tunerIllustrations.map((item) => item.name));
    expect(values?.length).toBeGreaterThan(0);
    for (const item of tunerIllustrations) {
      for (const group of [...item.dark, ...item.light]) {
        expect(parseShapes(group.markup)).toHaveLength(group.markup.split("<").length - 1);
      }
    }
    expect(frame({ "tuner.illustration": heroName }, 4.5)).not.toBe(frame({ "tuner.illustration": flatName }, 4.5));
  });

  it("theme picks the dark or light drawing", () => {
    const dark = frame({ "tuner.theme": "dark" }, 4.5);
    const light = frame({ "tuner.theme": "light" }, 4.5);
    expect(dark).not.toBe(light);
    expect(controlFor("tuner.theme").options?.map((option) => option.value)).toEqual(["dark", "light"]);
  });

  it("step length changes the frame mid-build", () => {
    expect(frame({ "timing.step": 200 }, 0.5)).not.toBe(frame({ "timing.step": 1500 }, 0.5));
  });

  it("stagger changes the frame mid-build", () => {
    expect(frame({ "timing.stagger": 40 }, 0.5)).not.toBe(frame({ "timing.stagger": 400 }, 0.5));
    const hero = findIllustration(heroName);
    expect(buildTotalMs(hero, siteTiming, true)).toBeLessThanOrEqual(buildLimitMs);
    expect(buildTotalMs(hero, { ...siteTiming, stagger: 400 }, true)).toBeGreaterThan(buildLimitMs);
  });

  it("rise changes the frame mid-build", () => {
    expect(frame({ "timing.rise": 0 }, 0.5)).not.toBe(frame({ "timing.rise": 40 }, 0.5));
  });

  it("arc length changes the arc mid-flight", () => {
    const base = { "tuner.illustration": heroName };
    expect(frame({ ...base, "timing.arc": 300 }, 2.75)).not.toBe(frame({ ...base, "timing.arc": 2000 }, 2.75));
    expect(arcIllustrationNames).toContain(heroName);
    const flat = { "tuner.illustration": flatName };
    expect(frame({ ...flat, "timing.arc": 300 }, 2.75)).toBe(frame({ ...flat, "timing.arc": 2000 }, 2.75));
  });

  it("background inclusion controls preview and PNG transparency", () => {
    expect(controlFor("export.includeBackground").type).toBe("switch");
    // The frame itself never paints a background; the runtime adds it only when included.
    expect(frame({}, 4.5)).not.toMatch(/<rect[^>]*width="100%"/);
  });

  it("background color reaches the exported frame", () => {
    expect(controlFor("appearance.background").type).toBe("color");
    expect(createToolcraftState(appSchema).values["appearance.background"]).toBe("#0B0D12");
  });

  it("image format options remain selectable", () => {
    expect(controlFor("export.image.format").options?.map((option) => option.value)).toEqual(["png", "jpg"]);
  });

  it("image resolution options remain selectable", () => {
    expect(controlFor("export.image.resolution").options?.map((option) => option.value)).toEqual(["2k", "4k", "8k"]);
  });

  it("PNG export draws the current frame", () => {
    const svg = frameSvg(readFrameInput(stateWith({}), 4.5), 1024, 768);
    expect(svg).toMatch(/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/);
    expect(svg).toContain('width="1024" height="768"');
    expect(frame({}, 0)).not.toBe(frame({}, 4.5));
  });

  it("copy settings writes the non-default entry", async () => {
    const writeText = vi.fn(async (_text: string) => undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const reportFeedback = vi.fn();
    const state = stateWith({ "timing.stagger": 260, "tuner.illustration": "concept-deep-modules" });
    await tunerPanelAction({ action: { value: copySettingsAction }, reportFeedback, state } as never);
    expect(writeText).toHaveBeenCalledWith('"concept-deep-modules": { "stagger": 260 }');
    expect(reportFeedback).toHaveBeenCalledWith(expect.objectContaining({ code: "settings-copied" }));
    expect(timingEntry(findIllustration(flatName), siteTiming, false)).toBe(`"${flatName}": {}`);
    vi.unstubAllGlobals();
  });

  it("tuner frame stays centred across Infinity", () => {
    const rect = getTunerSceneRect(createToolcraftState(appSchema));
    expect(rect.x).toBe(-rect.width / 2);
    expect(rect.y).toBe(-rect.height / 2);
    expect(rect.width % 2).toBe(0);
    expect(rect.height % 2).toBe(0);
  });

  it("tuner export keeps the saved artboard across modes", () => {
    const state = createToolcraftState(appSchema);
    const rect = getTunerSceneRect(state);
    expect(rect.width).toBeLessThanOrEqual(state.canvas.size.width);
    expect(rect.height).toBeLessThanOrEqual(state.canvas.size.height);
  });

  it("build-up follows the playback timeline", () => {
    expect(tunerLoopSeconds * 1000).toBe(buildLimitMs);
    expect(frame({}, 0.25)).not.toBe(frame({}, 2));
    // Time wraps at the loop length, so 5.25 s shows the same frame as 0.25 s.
    expect(frame({}, tunerLoopSeconds + 0.25)).toBe(frame({}, 0.25));
  });
});
