import type { ToolcraftProductExportRenderer } from "@/toolcraft/runtime";
import type { ToolcraftAppPorts } from "@/toolcraft/runtime/react";

import { copySettingsAction } from "./tuner-controls";
import { frameSvg, readFrameInput } from "./tuner-scene";
import { timingEntry } from "./tuner-timing";

type PanelActionHandler = NonNullable<NonNullable<ToolcraftAppPorts["actions"]>["onPanelAction"]>;

/** PNG export: the same frame the canvas shows, at the runtime's output resolution. */
export const tunerExportRenderer: ToolcraftProductExportRenderer = {
  baseFileName: "illustration-frame",
  async renderFrame({ context, frame, signal, state, timeSeconds }) {
    const input = readFrameInput(state, timeSeconds);
    const transform = context.getTransform();
    const scale = Math.max(Math.abs(transform.a), Math.abs(transform.d), 1);
    const image = new Image();
    image.decoding = "async";
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      frameSvg(input, frame.width * scale, frame.height * scale),
    )}`;
    await image.decode();
    signal.throwIfAborted();
    context.drawImage(image, frame.x, frame.y, frame.width, frame.height);
  },
};

/** Copy settings: the animation.json entry for the current illustration, non-default keys only. */
export const tunerPanelAction: PanelActionHandler = async ({ action, reportFeedback, state }) => {
  if (action.value !== copySettingsAction) return;
  const input = readFrameInput(state, 0);
  const entry = timingEntry(input.illustration, input.timing, input.arc);
  await navigator.clipboard.writeText(entry);
  reportFeedback({ code: "settings-copied", message: `Copied ${entry}` });
};
