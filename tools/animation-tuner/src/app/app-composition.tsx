import { composeToolcraftApp } from "@/toolcraft/runtime/react";

import { appSchema } from "./app-schema";
import { TunerCanvas } from "./tuner-canvas";
import { tunerExportRenderer, tunerPanelAction } from "./tuner-export";
import { getTunerSceneRect } from "./tuner-scene";

export const appComposition = composeToolcraftApp(appSchema, {
  actions: { onPanelAction: tunerPanelAction },
  scene: {
    canvasContent: <TunerCanvas />,
    rasterFrameRenderer: tunerExportRenderer,
    renderDefaultCanvasMedia: false,
    sceneBoundsProvider: ({ state }) => [getTunerSceneRect(state)],
  },
});
