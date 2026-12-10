import * as React from "react";
import {
  useToolcraftProductSceneFrame,
  useToolcraftSelector,
} from "@/toolcraft/runtime/react";

import { buildTotalMs } from "./tuner-timing";
import {
  frameGroups,
  frameOpacity,
  readFrameInput,
  type TunerFrameInput,
  viewBox,
} from "./tuner-scene";
import { parseShapes, type TunerShape } from "./tuner-markup";
import styles from "./tuner-canvas.module.css";

type SelectorState = Parameters<Parameters<typeof useToolcraftSelector>[0]>[0];

function selectFrameInput(state: SelectorState): TunerFrameInput {
  return readFrameInput(state, state.timeline.currentTimeSeconds);
}

function sameFrameInput(previous: TunerFrameInput, next: TunerFrameInput): boolean {
  return (
    previous.illustration === next.illustration &&
    previous.theme === next.theme &&
    previous.durationMs === next.durationMs &&
    previous.timeMs === next.timeMs &&
    previous.timing.arc === next.timing.arc &&
    previous.timing.rise === next.timing.rise &&
    previous.timing.stagger === next.timing.stagger &&
    previous.timing.step === next.timing.step
  );
}

function TunerShapeElement({ shape }: Readonly<{ shape: TunerShape }>): React.JSX.Element {
  const { cx, cy, d, fill, points, rx, ry, stroke, strokeDasharray, strokeWidth, x1, x2, y1, y2 } = shape.attributes;
  const paint = { fill, stroke, strokeDasharray, strokeWidth };
  switch (shape.tag) {
    case "ellipse":
      return <ellipse cx={cx} cy={cy} fill={paint.fill} rx={rx} ry={ry} stroke={paint.stroke} strokeDasharray={paint.strokeDasharray} strokeWidth={paint.strokeWidth} />;
    case "line":
      return <line fill={paint.fill} x1={x1} x2={x2} y1={y1} y2={y2} stroke={paint.stroke} strokeDasharray={paint.strokeDasharray} strokeWidth={paint.strokeWidth} />;
    case "path":
      return <path d={d} fill={paint.fill} stroke={paint.stroke} strokeDasharray={paint.strokeDasharray} strokeWidth={paint.strokeWidth} />;
    case "polygon":
      return <polygon fill={paint.fill} points={points} stroke={paint.stroke} strokeDasharray={paint.strokeDasharray} strokeWidth={paint.strokeWidth} />;
  }
}

const TunerGroup = React.memo(function TunerGroup({
  markup,
  opacity,
  transform,
}: Readonly<{ markup: string; opacity: string; transform: string }>) {
  return (
    <g opacity={opacity} transform={transform}>
      {parseShapes(markup).map((shape, index) => (
        <TunerShapeElement key={index} shape={shape} />
      ))}
    </g>
  );
});

/** The build-up at the current timeline time, drawn as the same SVG groups the site animates. */
export function TunerCanvas(): React.JSX.Element | null {
  const sceneFrame = useToolcraftProductSceneFrame();
  const input = useToolcraftSelector(selectFrameInput, sameFrameInput);
  if (sceneFrame.kind !== "ready") return null;
  const progress = input.durationMs > 0 ? input.timeMs / input.durationMs : 0;

  return (
    <svg
      aria-label={input.illustration.alt}
      className={styles.scene}
      data-timeline-progress={progress.toFixed(4)}
      data-toolcraft-product-output=""
      data-tuner-build-ms={buildTotalMs(input.illustration, input.timing, input.arc)}
      data-tuner-illustration={input.illustration.name}
      data-tuner-theme={input.theme}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      viewBox={viewBox(input.illustration)}
    >
      <g opacity={frameOpacity(input)}>
        {frameGroups(input).map((group) => (
          <TunerGroup
            key={group.key}
            markup={group.markup}
            opacity={group.opacity}
            transform={group.transform}
          />
        ))}
      </g>
    </svg>
  );
}
