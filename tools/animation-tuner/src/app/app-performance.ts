import {
  defineToolcraftDiscreteFixtureAdapter,
  defineToolcraftPerformance,
  type ToolcraftEnvelopePerformanceConfig,
} from "@/toolcraft/runtime";

const exportLongEdgeFixture = defineToolcraftDiscreteFixtureAdapter({
  dimensionId: "export-long-edge",
  domain: {
    kind: "schema-options",
    optionValues: ["2k", "4k", "8k"],
    target: "export.image.resolution",
  },
  entries: [
    { appliedValue: "2k", value: 2_048 },
    { appliedValue: "4k", value: 4_096 },
    { appliedValue: "8k", value: 8_192 },
  ],
});

/**
 * The preview is a few dozen retained SVG groups whose opacity and transform change per frame;
 * no tuning control changes how much is drawn. The only workload magnitude is the exported
 * frame's long edge, which the runtime-owned Image Export resolution selects.
 */
const tunerPerformance: ToolcraftEnvelopePerformanceConfig = {
  fixtureAdapters: {
    dimensions: { "export-long-edge": exportLongEdgeFixture },
  },
  rendererStrategy: "none",
  scenarios: [],
  usesCustomRenderer: false,
  workloadEnvelope: {
    dimensions: [
      {
        batchMax: 8_192,
        customMappingReason: "The image resolution option maps to its exact numeric long edge.",
        defaultValue: 4_096,
        id: "export-long-edge",
        mapping: "custom",
        source: { kind: "schema-target", target: "export.image.resolution" },
        unit: "pixels",
      },
    ],
  },
};

export const appPerformance = defineToolcraftPerformance(tunerPerformance);
