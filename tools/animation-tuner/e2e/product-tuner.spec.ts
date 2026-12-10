import type { Download, Locator, Page } from "@playwright/test";

import { createToolcraftState, getToolcraftImageExportSize } from "@/toolcraft/runtime";

import {
  appControlSectionInventory,
  getToolcraftControlApplicabilityCases,
} from "../src/app/app-acceptance";
import { tunerTestNames } from "../src/app/app-acceptance-data";
import { appSchema } from "../src/app/app-schema";
import { arcIllustrationNames, tunerIllustrations } from "../src/app/tuner-data";
import { getTunerSceneRect } from "../src/app/tuner-scene";
import {
  expectToolcraftAcceptanceOutcome,
  expectToolcraftExportedArtifact,
} from "./browser-acceptance-outcome-helpers";
import { expectToolcraftBackgroundOutputSemantics } from "./browser-background-output-evidence";
import { expectToolcraftControlApplicabilityState } from "./browser-control-applicability-evidence";
import {
  expectToolcraftInfinityCanvasBackgroundEvidence,
  expectToolcraftInfinityCanvasImageExportEvidence,
  expectToolcraftInfinityCanvasModeEvidence,
  observeInfinityCanvas,
  observeInfinityCanvasBackground,
} from "./browser-infinity-canvas-evidence";
import { expectToolcraftImageExportArtifact } from "./browser-media-export-evidence";
import { createToolcraftBrowserProofSession } from "./browser-proof-session";
import { expectToolcraftStandardTimelinePlayback } from "./browser-standard-timeline-evidence";
import { inspectToolcraftImageDownload } from "./image-artifact-inspection";
import { expectToolcraftSegmentedControlCellsPreservePadding } from "./performance-control-layout-helpers";
import { expectToolcraftProductObservableToChange } from "./product-observable-helpers";
import { expect, test } from "./toolcraft-product-test";

const output = "[data-toolcraft-product-output]";
const pageBackground: readonly [number, number, number, number] = [11, 13, 18, 255];

function target(page: Page, name: string): Locator {
  return page.locator(`[data-toolcraft-control-target="${name}"]`);
}

/** Pause the build-up at `quarters` x 0.25 s on the timeline. */
async function pauseAt(page: Page, quarters: number): Promise<void> {
  const scrubber = page.getByRole("slider", { name: "Playback position" });
  if (!(await scrubber.isVisible())) {
    await target(page, "panels.timeline.extended").getByRole("switch").click();
    await expect(scrubber).toBeVisible();
  }
  const pause = page.getByRole("button", { name: "Pause playback" });
  if (await pause.isVisible()) await pause.click();
  await scrubber.press("Home");
  for (let index = 0; index < quarters; index += 1) await scrubber.press("ArrowRight");
  await expect(scrubber).toHaveAttribute("aria-valuenow", String(quarters * 0.25));
}

async function openTuner(page: Page, quarters = 18) {
  await page.goto("/");
  await expect(page.locator(output)).toBeVisible({ timeout: 20_000 });
  await pauseAt(page, quarters);
  return createToolcraftBrowserProofSession(page);
}

async function selectOption(page: Page, controlTarget: string, optionName: string): Promise<void> {
  const trigger = target(page, controlTarget).getByRole("combobox");
  await trigger.click();
  await page.locator('[data-slot="select-item"]').filter({ hasText: optionName }).first().click();
  await expect(trigger).toContainText(optionName);
}

async function pressSlider(control: Locator, key: "End" | "Home"): Promise<void> {
  const slider = control.getByRole("slider");
  const before = await slider.getAttribute("aria-valuenow");
  await slider.press(key);
  await expect(slider).not.toHaveAttribute("aria-valuenow", before ?? "");
}

async function exportImage(page: Page): Promise<Download> {
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: /^Export (PNG|JPG)$/ }).click();
  return download;
}

function expectedExportSize(mode: "finite" | "infinite" = "finite") {
  const state = createToolcraftState(appSchema);
  const { height, width } = state.canvas.size;
  const frame = mode === "finite" ? { height, width, x: 0, y: 0 } : getTunerSceneRect(state);
  const size = getToolcraftImageExportSize({ frame, resolution: "4k", state });
  return { height: size.height, width: size.width };
}

test(tunerTestNames.illustration, async ({ page }) => {
  const session = await openTuner(page);
  const names = tunerIllustrations.map((item) => item.name);
  const choose = async (control: Locator, currentPage: Page, next: string) => {
    await control.getByRole("combobox").click();
    await currentPage.locator('[data-slot="select-item"]').nth(names.indexOf(next)).click();
    await expect(currentPage.locator(output)).toHaveAttribute("data-tuner-illustration", next);
    await expect(control.getByRole("combobox")).toHaveAttribute("aria-expanded", "false");
    await expect(target(currentPage, "timing.arc")).toHaveCount(arcIllustrationNames.includes(next) ? 1 : 0);
  };
  // Raster proof that switching illustration redraws the output.
  await expectToolcraftProductObservableToChange(
    session,
    session.controlAction("tuner.illustration", (control, currentPage) => choose(control, currentPage, names[1]!)),
    { requirementId: "tuner.illustration" },
  );
  // Every other option swaps the drawing and its accessible name.
  const control = target(page, "tuner.illustration");
  for (const name of [...names.slice(2), names[0]!]) {
    const before = await page.locator(output).getAttribute("aria-label");
    await choose(control, page, name);
    const item = tunerIllustrations.find((entry) => entry.name === name)!;
    await expect(page.locator(output)).toHaveAttribute("aria-label", item.alt);
    if (before !== item.alt) await expect(page.locator(output)).not.toHaveAttribute("aria-label", before ?? "");
  }
});

test(tunerTestNames.theme, async ({ page }) => {
  const session = await openTuner(page);
  await expectToolcraftSegmentedControlCellsPreservePadding(page, "Theme", {
    requirementId: "tuner.theme",
    target: "tuner.theme",
  });
  for (const theme of ["Light", "Dark"] as const) {
    await expectToolcraftProductObservableToChange(
      session,
      session.controlAction("tuner.theme", async (control, currentPage) => {
        await control.getByRole("button", { exact: true, name: theme }).click();
        await expect(currentPage.locator(output)).toHaveAttribute(
          "data-tuner-theme",
          theme.toLowerCase(),
        );
      }),
      { requirementId: "tuner.theme" },
    );
  }
});

for (const [testName, controlTarget, requirementId] of [
  [tunerTestNames.step, "timing.step", "tuner.step"],
  [tunerTestNames.stagger, "timing.stagger", "tuner.stagger"],
  [tunerTestNames.rise, "timing.rise", "tuner.rise"],
] as const) {
  test(testName, async ({ page }) => {
    const session = await openTuner(page, 2);
    await expectToolcraftProductObservableToChange(
      session,
      session.controlAction(controlTarget, (control) => pressSlider(control, "End")),
      { requirementId },
    );
    await expectToolcraftProductObservableToChange(
      session,
      session.controlAction(controlTarget, (control) => pressSlider(control, "Home")),
      { requirementId },
    );
  });
}

test(tunerTestNames.arc, async ({ page }) => {
  // 2.75 s on the hero scene: the last piece (14 x 140 ms) has landed and the arc is mid-flight.
  const session = await openTuner(page, 11);
  const cases = getToolcraftControlApplicabilityCases({
    schema: appSchema,
    sectionInventory: appControlSectionInventory,
    target: "timing.arc",
  });
  expect(cases.length).toBe(tunerIllustrations.length);
  const ordered = [
    ...cases.filter((item) => item.expectation === "hidden"),
    ...cases.filter((item) => item.expectation === "visible"),
  ];
  for (const applicabilityCase of ordered) {
    await expectToolcraftControlApplicabilityState(
      session,
      session.controlAction("tuner.illustration", async (control, currentPage) => {
        const value = String(applicabilityCase.selectorValue);
        if ((await currentPage.locator(output).getAttribute("data-tuner-illustration")) === value) return;
        await control.getByRole("combobox").click();
        const index = tunerIllustrations.findIndex((item) => item.name === value);
        await currentPage.locator('[data-slot="select-item"]').nth(index).click();
        await expect(currentPage.locator(output)).toHaveAttribute("data-tuner-illustration", value);
      }),
      applicabilityCase,
      { baseRequirementId: "tuner.arc" },
    );
    if (applicabilityCase.expectation === "visible") {
      await expectToolcraftProductObservableToChange(
        session,
        session.controlAction("timing.arc", (control) => pressSlider(control, "End")),
        {
          requirementId: `tuner.arc#applicability:tuner.illustration=${encodeURIComponent(JSON.stringify(applicabilityCase.selectorValue))}:visible`,
        },
      );
    }
  }
});

test(tunerTestNames.backgroundInclusion, async ({ page }) => {
  const session = await openTuner(page);
  const observePreview = session.observe((root) => {
    const layer = root.querySelector<HTMLElement>("[data-toolcraft-finite-background-layer]");
    const color = layer ? getComputedStyle(layer).backgroundColor : "none";
    return {
      backgroundVisible: color !== "none" && color !== "rgba(0, 0, 0, 0)",
      outputSignature: `${color}|${root.querySelector("[data-toolcraft-product-output]") ? "svg" : "none"}`,
    };
  });
  await expectToolcraftBackgroundOutputSemantics(
    observePreview,
    session.controlAction("export.includeBackground", async (control) => {
      await control.getByRole("switch").click();
      await expect(control.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    }),
    { backgroundVisible: false, outputSignature: "none|svg" },
    session.targetAction("tuner.actions", exportImage),
    async (download) => {
      const inspected = await inspectToolcraftImageDownload({
        backgroundRgba: [0, 0, 0, 0],
        download,
        page,
      });
      return {
        ...inspected.inspection,
        backgroundAlpha: inspected.observation.normalizedPixels[3] ?? -1,
      };
    },
    { requirementId: "tuner.background-inclusion" },
  );
  await target(page, "export.includeBackground").getByRole("switch").click();
  await target(page, "canvas.infinity").getByRole("switch").click();
  const infinite = await observeInfinityCanvasBackground(page);
  await target(page, "export.includeBackground").getByRole("switch").click();
  const backgroundExcluded = await observeInfinityCanvasBackground(page);
  await target(page, "export.includeBackground").getByRole("switch").click();
  const backgroundRestored = await observeInfinityCanvasBackground(page);
  await expectToolcraftInfinityCanvasBackgroundEvidence(
    { backgroundExcluded, backgroundRestored, infinite },
    {
      expectedBackgroundColor: "#0B0D12",
      requirementId: "tuner.background-inclusion",
      target: "export.includeBackground",
    },
  );
});

test(tunerTestNames.backgroundColor, async ({ page }) => {
  const session = await openTuner(page);
  const cases = getToolcraftControlApplicabilityCases({
    schema: appSchema,
    sectionInventory: appControlSectionInventory,
    target: "appearance.background",
  });
  expect(cases.length).toBe(2);
  for (const applicabilityCase of [...cases].sort((left) => (left.selectorValue === false ? -1 : 1))) {
    await expectToolcraftControlApplicabilityState(
      session,
      session.controlAction("export.includeBackground", async (control) => {
        const toggle = control.getByRole("switch");
        const wanted = String(applicabilityCase.selectorValue);
        if ((await toggle.getAttribute("aria-checked")) !== wanted) await toggle.click();
        await expect(toggle).toHaveAttribute("aria-checked", wanted);
      }),
      applicabilityCase,
      { baseRequirementId: "tuner.background-color" },
    );
    const color = applicabilityCase.selectorValue === true ? "#203040" : "#405060";
    const input = target(page, "appearance.background").getByRole("textbox");
    await input.fill(color);
    await input.press("Enter");
    const expectedCorner: readonly [number, number, number, number] =
      applicabilityCase.selectorValue === true ? [32, 48, 64, 255] : [0, 0, 0, 0];
    await expectToolcraftExportedArtifact(
      session.controlAction("appearance.background", (_control, currentPage) => exportImage(currentPage)),
      async (download) => {
        const inspected = await inspectToolcraftImageDownload({
          backgroundRgba: expectedCorner,
          download,
          page,
        });
        expect(Array.from(inspected.observation.normalizedPixels.slice(0, 4))).toEqual([
          ...expectedCorner,
        ]);
        return inspected.inspection;
      },
      {
        requirementId: `tuner.background-color#applicability:export.includeBackground=${String(applicabilityCase.selectorValue)}:visible`,
      },
    );
  }
});

test(tunerTestNames.format, async ({ page }) => {
  const session = await openTuner(page);
  for (const format of ["JPG", "PNG"]) {
    await expectToolcraftProductObservableToChange(
      session,
      session.controlAction("export.image.format", (_control, currentPage) =>
        selectOption(currentPage, "export.image.format", format),
      ),
      {
        requirementId: "tuner.image-format",
        selector: '[data-toolcraft-control-target="export.image.format"] [role="combobox"]',
      },
    );
    await expect(page.getByRole("button", { name: `Export ${format}` })).toBeVisible();
  }
});

test(tunerTestNames.resolution, async ({ page }) => {
  const session = await openTuner(page);
  for (const resolution of ["2K", "8K", "4K"]) {
    await expectToolcraftProductObservableToChange(
      session,
      session.controlAction("export.image.resolution", (_control, currentPage) =>
        selectOption(currentPage, "export.image.resolution", resolution),
      ),
      {
        requirementId: "tuner.image-resolution",
        selector: '[data-toolcraft-control-target="export.image.resolution"] [role="combobox"]',
      },
    );
  }
});

test(tunerTestNames.imageExport, async ({ page }) => {
  const session = await openTuner(page);
  const size = expectedExportSize();
  await expectToolcraftImageExportArtifact(session.targetAction("tuner.actions", exportImage), {
    backgroundRgba: pageBackground,
    expectedBounds: { height: 0.65625, width: 0.6875, x: 0.15625, y: 0.1875 },
    expectedHeight: size.height,
    expectedMediaType: "image/png",
    expectedPixels: [
      { rgba: pageBackground, xRatio: 0.01, yRatio: 0.01 },
      { rgba: [63, 111, 224, 255], xRatio: 0.5, yRatio: 0.5 },
    ],
    expectedWidth: size.width,
    page,
    requirementId: "tuner.image-export",
  });
});

test(tunerTestNames.copy, async ({ page }) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  const session = await openTuner(page);
  const index = tunerIllustrations.findIndex((item) => item.name === "concept-deep-modules");
  await target(page, "tuner.illustration").getByRole("combobox").click();
  await page.locator('[data-slot="select-item"]').nth(index).click();
  const stagger = target(page, "timing.stagger").getByRole("slider");
  await stagger.press("Home");
  for (let step = 0; step < 22; step += 1) await stagger.press("ArrowRight");
  await expect(stagger).toHaveAttribute("aria-valuenow", "260");
  await page.evaluate(() => navigator.clipboard.writeText(""));
  const clipboard = await expectToolcraftAcceptanceOutcome(
    () => page.evaluate(() => navigator.clipboard.readText()),
    session.targetAction("tuner.actions", async (currentPage) => {
      await currentPage.getByRole("button", { name: "Copy settings" }).click();
    }),
    { evidenceType: "command-side-effect", requirementId: "tuner.copy-settings" },
  );
  expect(clipboard).toBe('"concept-deep-modules": { "stagger": 260 }');
});

test(tunerTestNames.infinityMode, async ({ page }) => {
  await openTuner(page);
  const identity = () =>
    page.evaluateHandle(() => ({
      host: document.querySelector("[data-toolcraft-product-scene]"),
      output: document.querySelector("[data-toolcraft-product-output]"),
    }));
  const compare = (handle: Awaited<ReturnType<typeof identity>>) =>
    page.evaluate(
      (baseline) => ({
        productHostPreserved:
          baseline.host !== null &&
          baseline.host === document.querySelector("[data-toolcraft-product-scene]"),
        productOutputPreserved:
          baseline.output !== null &&
          baseline.output === document.querySelector("[data-toolcraft-product-output]"),
      }),
      handle,
    );
  const infinity = target(page, "canvas.infinity").getByRole("switch");
  const surface = page.locator("[data-toolcraft-canvas-mode]");
  const before = await observeInfinityCanvas(page);
  const initialIdentity = await identity();
  await infinity.click();
  await expect(surface).toHaveAttribute("data-toolcraft-canvas-mode", "infinite");
  const enabled = await observeInfinityCanvas(page);
  const beforeToEnabled = await compare(initialIdentity);
  const viewport = page.getByRole("application", { name: "Canvas viewport" });
  const box = await viewport.boundingBox();
  if (!box) throw new Error("Canvas viewport has no bounding box.");
  await page.mouse.move(box.x + 40, box.y + box.height - 40);
  await viewport.focus();
  await page.keyboard.down("Space");
  await page.mouse.down();
  await page.mouse.move(box.x + 80, box.y + box.height - 16, { steps: 4 });
  await page.mouse.up();
  await page.keyboard.up("Space");
  const afterPan = await observeInfinityCanvas(page);
  await expect(page.locator('[data-slot="toolcraft-runtime-app"]')).toHaveAttribute(
    "data-toolcraft-persistence-status",
    "success",
  );
  await page.reload();
  await expect(page.locator(output)).toBeVisible();
  await pauseAt(page, 18);
  await expect(surface).toHaveAttribute("data-toolcraft-canvas-mode", "infinite");
  const afterReload = await observeInfinityCanvas(page);
  const restoredIdentity = await identity();
  await target(page, "canvas.infinity").getByRole("switch").click();
  await expect(surface).toHaveAttribute("data-toolcraft-canvas-mode", "finite");
  const restored = await observeInfinityCanvas(page);
  const afterReloadToRestored = await compare(restoredIdentity);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(surface).toHaveAttribute("data-toolcraft-canvas-mode", "infinite");
  const undone = await observeInfinityCanvas(page);
  const restoredToUndone = await compare(restoredIdentity);
  await page.getByRole("button", { name: "Redo" }).click();
  await expect(surface).toHaveAttribute("data-toolcraft-canvas-mode", "finite");
  const redone = await observeInfinityCanvas(page);
  const undoneToRedone = await compare(restoredIdentity);
  const sceneRect = before.productScene.worldRect;
  if (!sceneRect) throw new Error("The product scene has no world rectangle.");
  await expectToolcraftInfinityCanvasModeEvidence(
    { afterPan, afterReload, before, enabled, redone, restored, undone },
    { afterReloadToRestored, beforeToEnabled, restoredToUndone, undoneToRedone },
    {
      expectedFiniteSize: {
        height: createToolcraftState(appSchema).canvas.size.height,
        width: createToolcraftState(appSchema).canvas.size.width,
      },
      expectedSceneRect: sceneRect,
      requirementId: "tuner.infinity-mode",
      target: "canvas.infinity",
    },
  );
});

test(tunerTestNames.infinityExport, async ({ page }) => {
  await openTuner(page);
  const finiteDownload = await exportImage(page);
  const finite = await inspectToolcraftImageDownload({
    backgroundRgba: pageBackground,
    download: finiteDownload,
    page,
  });
  await target(page, "canvas.infinity").getByRole("switch").click();
  const infiniteDownload = await exportImage(page);
  const infinite = await inspectToolcraftImageDownload({
    backgroundRgba: pageBackground,
    download: infiniteDownload,
    page,
  });
  await expectToolcraftInfinityCanvasImageExportEvidence(
    { finite: finite.inspection, infinite: infinite.inspection },
    {
      expectedSize: { finite: expectedExportSize(), infinite: expectedExportSize("infinite") },
      requirementId: "tuner.infinity-export",
      target: "canvas.infinity",
    },
  );
});

test(tunerTestNames.timeline, async ({ page }) => {
  const session = await openTuner(page);
  await expectToolcraftStandardTimelinePlayback(session, {
    markerSelector: output,
    requirementId: "tuner.timeline",
  });
});
