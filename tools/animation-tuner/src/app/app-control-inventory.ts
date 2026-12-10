import type { ToolcraftControlSectionInventoryEntry } from "./acceptance/types";

export const appControlSectionInventory: readonly ToolcraftControlSectionInventoryEntry[] = [
  {
    entity: "Illustration build-up",
    entityId: "illustration-build-up",
    finiteSelectors: [
      {
        affectedTargets: [],
        reason:
          "The illustration decides whether there is a promotion arc to time; only drawings with an arc show Arc length.",
        role: "branch",
        target: "tuner.illustration",
      },
      {
        reason: "Theme swaps the drawing between its dark-page and light-page colors.",
        role: "parameter",
        target: "tuner.theme",
      },
    ],
    groupingReason:
      "The illustration, its theme and its four timing values together define one build-up animation and one animation.json entry.",
    id: "build-up",
    targets: [
      "tuner.illustration",
      "tuner.theme",
      "timing.step",
      "timing.stagger",
      "timing.rise",
      "timing.arc",
    ],
    title: "Build-up",
  },
  {
    entity: "Output background",
    entityId: "output-background",
    finiteSelectors: [
      {
        affectedTargets: ["appearance.background"],
        reason: "Background inclusion determines whether its color affects output.",
        role: "branch",
        target: "export.includeBackground",
      },
    ],
    groupingReason:
      "Inclusion and color jointly define the page color behind the preview and the exported frame.",
    id: "background",
    targets: ["export.includeBackground", "appearance.background"],
    title: "Background",
  },
  {
    entity: "Image delivery",
    entityId: "image-delivery",
    finiteSelectors: [
      {
        reason: "Image format changes its own exported artifact encoding.",
        role: "parameter",
        target: "export.image.format",
      },
      {
        reason: "Image resolution changes its own exported artifact dimensions.",
        role: "parameter",
        target: "export.image.resolution",
      },
    ],
    groupingReason:
      "Format and resolution jointly configure the exported illustration frame.",
    id: "runtime.image-export",
    targets: ["export.image.format", "export.image.resolution"],
    title: "Image Export",
  },
];
