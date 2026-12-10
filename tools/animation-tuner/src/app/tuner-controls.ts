import type { ToolcraftControlSchema } from "@/toolcraft/runtime";

import {
  arcIllustrationNames,
  defaultIllustrationName,
  illustrationLabel,
  siteTiming,
  tunerIllustrations,
} from "./tuner-data";

export const tunerTargets = Object.freeze({
  arc: "timing.arc",
  illustration: "tuner.illustration",
  rise: "timing.rise",
  stagger: "timing.stagger",
  step: "timing.step",
  theme: "tuner.theme",
});

const responsiveness = {
  performanceReason:
    "Each value only re-times a few dozen SVG groups for the current frame; the drawing itself is not rebuilt.",
  performanceRole: "responsiveness",
} as const;

export const buildUpControls = {
  illustration: {
    ...responsiveness,
    applicability: { mode: "always" },
    defaultValue: defaultIllustrationName,
    label: "Illustration",
    options: tunerIllustrations.map((item) => ({
      label: illustrationLabel(item),
      value: item.name,
    })),
    target: tunerTargets.illustration,
    type: "select",
  },
  theme: {
    ...responsiveness,
    applicability: { mode: "always" },
    defaultValue: "dark",
    label: "Theme",
    options: [
      { label: "Dark", value: "dark" },
      { label: "Light", value: "light" },
    ],
    target: tunerTargets.theme,
    type: "segmented",
  },
  step: {
    ...responsiveness,
    applicability: { mode: "always" },
    defaultValue: siteTiming.step,
    description: "How long each piece takes to rise into place.",
    label: "Step length",
    max: 1500,
    min: 200,
    sliderValueKind: "continuous",
    step: 10,
    target: tunerTargets.step,
    type: "slider",
    unit: "ms",
  },
  stagger: {
    ...responsiveness,
    applicability: { mode: "always" },
    defaultValue: siteTiming.stagger,
    description:
      "Delay between one piece starting and the next. Build length = last step x stagger + step (or + 0.9 x step + arc); keep it under 5000 ms.",
    label: "Stagger",
    max: 400,
    min: 40,
    sliderValueKind: "continuous",
    step: 10,
    target: tunerTargets.stagger,
    type: "slider",
    unit: "ms",
  },
  rise: {
    ...responsiveness,
    applicability: { mode: "always" },
    defaultValue: siteTiming.rise,
    description: "How far each piece travels up as it fades in.",
    label: "Rise",
    max: 40,
    min: 0,
    sliderValueKind: "continuous",
    step: 1,
    target: tunerTargets.rise,
    type: "slider",
    unit: "px",
  },
  arc: {
    ...responsiveness,
    applicability: {
      all: [{ oneOf: [...arcIllustrationNames], target: tunerTargets.illustration }],
      mode: "conditional",
    },
    defaultValue: siteTiming.arc,
    description: "How long the promotion arc takes to land after the last piece.",
    label: "Arc length",
    max: 2000,
    min: 300,
    sliderValueKind: "continuous",
    step: 10,
    target: tunerTargets.arc,
    type: "slider",
    unit: "ms",
  },
} as const satisfies Record<string, ToolcraftControlSchema>;

export const backgroundControls = {
  includeBackground: {
    applicability: { mode: "always" },
    defaultValue: true,
    description: "Paints the page color behind the drawing in the preview and the PNG.",
    label: "Include",
    performanceRole: "responsiveness",
    target: "export.includeBackground",
    type: "switch",
  },
  background: {
    applicability: { mode: "always" },
    defaultValue: "#0B0D12",
    label: false,
    performanceRole: "responsiveness",
    target: "appearance.background",
    type: "color",
  },
} as const satisfies Record<string, ToolcraftControlSchema>;

export const copySettingsAction = "copy-settings";

export const tunerActionControls = {
  copy: {
    actions: [
      {
        icon: "copy",
        label: "Copy settings",
        value: copySettingsAction,
        variant: "outline",
      },
    ],
    applicability: { mode: "always" },
    target: "tuner.actions",
    type: "panelActions",
  },
} as const satisfies Record<string, ToolcraftControlSchema>;
