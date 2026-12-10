# Toolcraft App Agent Worklog

## Status

Mode: product

Active change: tuner-initial

DOAE Animation Tuner: plays the site's isometric illustration build-up animations and tunes their timing before the values go into `tools/illustrations/animation.json`.

## Decisions

### Renderer

- Decision: Draw the frame as SVG in the DOM (`src/app/tuner-canvas.tsx`) from markup that `tools/illustrations/export.py` writes to `src/app/illustrations.generated.json`.
- Reason: The site illustrations are SVG and animate with CSS on `<g>` groups; replaying the same groups with the same cubic-bezier(0.25, 0.7, 0.25, 1) easing (`src/app/tuner-timing.ts`) shows what the site will show.
- Evidence: `src/app/tuner-scene.ts` builds one frame for both the preview and the PNG export; `e2e/product-tuner.spec.ts` checks the output changes for every control.

### View Interaction

- Decision: Non-spatial view interaction.
- Reason: The illustrations are flat SVG drawings with no camera or model to orbit.
- Evidence: `appProductReadiness.viewInteraction` in `src/app/app-acceptance-data.ts`.

### Interaction Ownership

- Decision: The panel owns every edit; the canvas only displays the frame.
- Reason: Timing values have no spatial handle on the drawing, so no operation is mirrored between canvas and panel.
- Evidence: `appProductReadiness.interactionOwnership` is empty.

### Timeline

- Decision: Playback-only timeline, 5 s loop, playing by default.
- Reason: 5 s is the WCAG 2.2.2 limit for auto-starting motion, so a build that overruns the loop is visibly too long. The last 400 ms fade the drawing so the loop wraps cleanly.
- Evidence: `timelineModule({ defaultDurationSeconds: 5, mode: "playback" })` in `src/app/app-schema.ts`; the browser test "build-up follows the playback timeline" covers scrub, loop and pause.

### Layers

- Decision: Do not enable layers.
- Reason: The tool tunes one illustration at a time; its groups are fixed by the source drawing.
- Evidence: `appSchema.panels.layers` is omitted.

### Controls

- Decision: One Build-up section (Illustration, Theme, Step length 200–1500 ms, Stagger 40–400 ms, Rise 0–40 px, Arc 300–2000 ms shown only for illustrations with an arc), the runtime background pair, and an Export footer with Copy settings.
- Reason: These are exactly the keys `animation.json` accepts. The stagger help text states the total formula and the 5000 ms limit, so no overlay is drawn on the canvas.
- Evidence: `src/app/tuner-controls.ts`, `src/app/app-control-inventory.ts`; applicability of Arc is browser-tested for all 12 illustrations.

### Export

- Decision: PNG/JPG frame export through `rasterFrameRenderer`, plus a Copy settings action that writes only the non-default `animation.json` entry to the clipboard. No SVG export.
- Reason: A browser cannot write `tools/illustrations/animation.json` in the repo, so the tool copies the entry for the user to paste, then `npm run illustrations` regenerates the site.
- Evidence: `src/app/tuner-export.ts`; browser tests "PNG export draws the current frame" and "copies the non-default animation.json entry".

### Performance

- Decision: Use lifecycle-aware protected delivery verification; no custom renderer strategy (`rendererStrategy: "none"`); one workload dimension, export long edge from `export.image.resolution`.
- Reason: The preview is at most a few dozen SVG groups; the only scaling cost is the export resolution.
- Evidence: `src/app/app-performance.ts`; `npm run verify:delivery` protected receipt.

## Decision Trail

### Delivery 1 - Animation tuner

- Change ID: tuner-initial
- Request: Leverage Toolcraft to create a tool that allows us to tweak and manipulate the animations for new illustrations going forward.
- Task type: Schema, renderer, export, timeline, acceptance and data bridge from the illustration generator.
- User-visible result: Pick any of the 12 animated illustrations, see its build-up play in dark or light, drag Step/Stagger/Rise/Arc and see the result and total length, export a PNG frame, and copy the `animation.json` entry.
- Source/reference checked: `tools/illustrations/export.py`, `tools/illustrations/animation.json` and the `.eo-anim` rules in `docs/.vitepress/theme/styles/base.css`.
- Reference inputs: None.
- Docs/contracts read: workflow.md, assembly-workflow.md, acceptance-testing.md, schema-reference.md, performance.md and core docs for timeline, export and background.
- Contract rules applied: runtime-shell-required, output-export-required, timeline playback proof, control applicability proof, Infinity canvas continuity and scene-bounds export.
- View interaction intent: non-spatial; the product has no visible three-dimensional scene or model.
- Interaction ownership: No cross-surface product operations; panel controls own every timing edit.
- Decision: SVG/DOM renderer driven by the runtime timeline, with the same easing and start formula as the site CSS (step i starts at i × stagger; the arc starts at n × stagger + 0.9 × step and slides in from (12, 6)).
- Alternatives rejected: Canvas 2D drawing (would re-implement SVG paint and drift from the site); writing `animation.json` from the browser (not possible, so the tool copies the entry); auto-loading saved timing into the sliders on illustration change (no supported hook for dependent value resets, so sliders start at the site defaults and the select labels show saved overrides, e.g. "Concept: Deep modules (stagger 260)").
- State/output mapping: `tuner.illustration` and `tuner.theme` choose the groups; `timing.*` values and timeline time feed `groupFrame` in `src/app/tuner-timing.ts`; the same frame goes to the canvas SVG and to the PNG export; Copy settings maps `timing.*` to the `animation.json` entry.
- Performance intent: ordinary-product-work
- Verification: Product unit tests in `src/app/app-schema.test.ts` and all 15 product browser tests in `e2e/product-tuner.spec.ts` pass; the generator still writes byte-identical site outputs.
- Risks: The generated JSON must be refreshed with `npm run illustrations` when a drawing changes; the tool pins csstype 3.2.3 through package overrides because 3.2.4 breaks the framework timeline typecheck.

## Evidence

- Source reviewed: `tools/illustrations/export.py`, `tools/illustrations/animation.json`, `docs/.vitepress/theme/styles/base.css`, `src/app/app-schema.ts`, `src/app/tuner-scene.ts`.
- Contract applied: runtime-shell-required, output-export-required, timeline-playback and Infinity canvas export contracts.

## Verification

Protected receipts own commands, selectors, measurements and pass/fail evidence. Product unit and browser tests passed before delivery verification.

## Risks

- Risk: Saved timing is not loaded into the sliders when the illustration changes; the select label shows the saved override instead.
- Risk: `package.json` overrides csstype to 3.2.3; remove the override once the framework types accept csstype 3.2.4.
- None: the cover (`public/toolcraft/cover.png`, settings in `app-cover-state.json`) is a 1280×720 capture of the real output SVG for Hero: Scene held at 4.0 s; it needs refreshing if the hero drawing changes.
