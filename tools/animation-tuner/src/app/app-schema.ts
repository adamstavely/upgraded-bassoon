import {
  defineToolcraft,
  imageExportModule,
  timelineModule,
} from "@/toolcraft/runtime";

import appDefaults from "./app-defaults.json" with { type: "json" };
import { appIdentity } from "./app-identity";
import {
  backgroundControls,
  buildUpControls,
  tunerActionControls,
} from "./tuner-controls";

/** One timeline loop is the WCAG 2.2.2 limit, so a build that runs past the end is too long. */
export const tunerLoopSeconds = 5;

export const appSchema = defineToolcraft({
  base: {
    canvas: {
      enabled: true,
      size: { height: 480, unit: "px", width: 640 },
      sizing: { mode: "editable-output" },
    },
    identity: appIdentity,
    panels: {
      controls: {
        sections: [
          {
            controls: buildUpControls,
            id: "build-up",
            title: "Build-up",
          },
          {
            controls: backgroundControls,
            id: "background",
            layoutGroups: [
              {
                columns: 2,
                controls: ["includeBackground", "background"],
                layout: "inline",
              },
            ],
            title: "Background",
          },
          {
            controls: tunerActionControls,
            id: "export",
            title: "Export",
          },
        ],
        title: "Animation Tuner",
      },
    },
    toolbar: {
      history: true,
      radar: true,
      theme: true,
      zoom: true,
    },
  },
  defaults: appDefaults,
  modules: [
    imageExportModule(),
    timelineModule({ defaultDurationSeconds: tunerLoopSeconds, mode: "playback" }),
  ],
});
