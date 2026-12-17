import { For, Show, createSignal } from "solid-js";
import type { CameraBox, Point } from "../engine/geometry";

interface DevCoordGridProps {
  viewBox: CameraBox;
  svgRef: () => SVGSVGElement | undefined;
}

export function DevCoordGrid(props: DevCoordGridProps) {
  const [picked, setPicked] = createSignal<Point | null>(null);

  const verticalLines = () => {
    const xs: number[] = [];
    const start = Math.ceil(props.viewBox.x / 10) * 10;
    const end = props.viewBox.x + props.viewBox.width;
    for (let x = start; x <= end; x += 10) xs.push(x);
    return xs;
  };

  const horizontalLines = () => {
    const ys: number[] = [];
    const start = Math.ceil(props.viewBox.y / 10) * 10;
    const end = props.viewBox.y + props.viewBox.height;
    for (let y = start; y <= end; y += 10) ys.push(y);
    return ys;
  };

  const handleClick = (e: MouseEvent) => {
    const svg = props.svgRef();
    if (!svg) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(ctm.inverse());
    const rounded = {
      x: Math.round(local.x * 10) / 10,
      y: Math.round(local.y * 10) / 10,
    };
    setPicked(rounded);
    const snippet = `{ x: ${rounded.x.toFixed(1)}, y: ${rounded.y.toFixed(1)} }`;
    navigator.clipboard?.writeText(snippet).catch(() => undefined);
  };

  return (
    <g onClick={handleClick} style={{ cursor: "crosshair" }}>
      <rect
        x={props.viewBox.x}
        y={props.viewBox.y}
        width={props.viewBox.width}
        height={props.viewBox.height}
        fill="transparent"
      />
      <For each={verticalLines()}>
        {(x) => (
          <>
            <line
              x1={x}
              y1={props.viewBox.y}
              x2={x}
              y2={props.viewBox.y + props.viewBox.height}
              stroke="rgba(255,255,255,0.22)"
              stroke-width="0.2"
            />
            <text
              x={x + 0.6}
              y={props.viewBox.y + 2.2}
              fill="rgba(255,255,255,0.65)"
              font-size="1.8"
            >
              {x}
            </text>
          </>
        )}
      </For>
      <For each={horizontalLines()}>
        {(y) => (
          <>
            <line
              x1={props.viewBox.x}
              y1={y}
              x2={props.viewBox.x + props.viewBox.width}
              y2={y}
              stroke="rgba(255,255,255,0.22)"
              stroke-width="0.2"
            />
            <text
              x={props.viewBox.x + 0.6}
              y={y - 0.6}
              fill="rgba(255,255,255,0.65)"
              font-size="1.8"
            >
              {y}
            </text>
          </>
        )}
      </For>
      <Show when={picked()}>
        {(pt) => (
          <g pointer-events="none">
            <circle cx={pt().x} cy={pt().y} r="0.9" fill="#fde047" />
            <text
              x={pt().x + 1.4}
              y={pt().y - 1.0}
              fill="#fde047"
              font-size="2.2"
              font-weight="700"
            >
              {`${pt().x.toFixed(1)}, ${pt().y.toFixed(1)}`}
            </text>
          </g>
        )}
      </Show>
    </g>
  );
}
