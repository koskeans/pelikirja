export interface Point {
  x: number;
  y: number;
}

export interface CameraBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type PitchMode = "full" | "half" | "plain";
export type HalfSide = "attack" | "defend";

export const PITCH_WIDTH = 68;
export const PITCH_HEIGHT = 105;

export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

export function easeInOutQuad(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
}

export function lerpPoint(from: Point, to: Point, t: number): Point {
  const c = clamp(t, 0, 1);
  return {
    x: from.x + (to.x - from.x) * c,
    y: from.y + (to.y - from.y) * c,
  };
}

export function quadraticBezier(
  from: Point,
  via: Point,
  to: Point,
  t: number
): Point {
  const c = clamp(t, 0, 1);
  const inv = 1 - c;
  return {
    x: inv * inv * from.x + 2 * inv * c * via.x + c * c * to.x,
    y: inv * inv * from.y + 2 * inv * c * via.y + c * c * to.y,
  };
}

export function getPitchViewBox(
  mode: PitchMode,
  halfSide: HalfSide = "attack",
  cameraBox?: CameraBox
): CameraBox {
  if (mode === "full") {
    return { x: 0, y: 0, width: PITCH_WIDTH, height: PITCH_HEIGHT };
  }
  if (mode === "half") {
    return halfSide === "defend"
      ? { x: 0, y: 49, width: PITCH_WIDTH, height: 56 }
      : { x: 0, y: 0, width: PITCH_WIDTH, height: 56 };
  }
  return cameraBox ?? { x: 0, y: 0, width: PITCH_WIDTH, height: PITCH_WIDTH };
}

export function isPointInBox(point: Point, box: CameraBox): boolean {
  return (
    point.x >= box.x &&
    point.x <= box.x + box.width &&
    point.y >= box.y &&
    point.y <= box.y + box.height
  );
}

export function isBoxInBox(inner: CameraBox, outer: CameraBox): boolean {
  return (
    inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.x + inner.width <= outer.x + outer.width &&
    inner.y + inner.height <= outer.y + outer.height
  );
}

/**
 * Computes the 4 metric corners of a mini-goal in order:
 * [frontLeft, frontRight, backRight, backLeft]
 * from goal-mouth midpoint (x, y), default width = 2.5 m, fixed net depth = 1.0 m,
 * and clockwise rotation (0° faces -y with net extending toward +y).
 */
export function miniGoalCorners(goal: {
  x: number;
  y: number;
  rotation: number;
  width?: number;
}): [Point, Point, Point, Point] {
  const halfW = (goal.width ?? 2.5) / 2;
  const depth = 1.0;
  const rad = (goal.rotation * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  const rotate = (lx: number, ly: number): Point => ({
    x: goal.x + lx * cos - ly * sin,
    y: goal.y + lx * sin + ly * cos,
  });

  return [
    rotate(-halfW, 0),
    rotate(halfW, 0),
    rotate(halfW, depth),
    rotate(-halfW, depth),
  ];
}

/**
 * Scales visual primitives proportionally for compact drill grids:
 * returns 1.0 when min(width, height) >= 56 m (full/half match tactics)
 * and scales linearly down to 0.45 at 10 m so players fit smaller drill pitches cleanly.
 */
export function computeVisualScale(viewBox: CameraBox): number {
  const minDim = Math.min(viewBox.width, viewBox.height);
  return clamp(0.45 + ((minDim - 10) / 46) * 0.55, 0.45, 1.0);
}

function fmtCoord(n: number): string {
  const rounded = Math.round(n * 1000) / 1000;
  return String(rounded === 0 ? 0 : rounded);
}

/**
 * Generates a deterministic SVG wavy path along a straight segment or quadratic Bezier
 * curve (off-curve control point `via`) ending with a straight terminal tail.
 */
export function wavyArrowPath(
  from: Point,
  to: Point,
  via?: Point,
  amplitude = 0.45,
  wavelength = 2.0,
  tailLength = 1.0
): string {
  if (from.x === to.x && from.y === to.y) {
    return "";
  }

  const hasValidVia =
    via !== undefined &&
    !(via.x === from.x && via.y === from.y) &&
    !(via.x === to.x && via.y === to.y);

  const samples = hasValidVia ? 48 : 1;
  const pts: Point[] = [];
  const cumLen: number[] = [0];

  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const p = hasValidVia
      ? quadraticBezier(from, via, to, t)
      : lerpPoint(from, to, t);
    pts.push(p);
    if (i > 0) {
      const prev = pts[i - 1];
      cumLen.push(cumLen[i - 1] + Math.hypot(p.x - prev.x, p.y - prev.y));
    }
  }

  const totalLen = cumLen[samples];
  if (totalLen < 2.5 * (wavelength / 2) || totalLen <= tailLength) {
    return `M ${fmtCoord(from.x)} ${fmtCoord(from.y)} L ${fmtCoord(to.x)} ${fmtCoord(to.y)}`;
  }

  const sampleAtDist = (dist: number): { point: Point; nx: number; ny: number } => {
    let idx = 0;
    while (idx < samples - 1 && cumLen[idx + 1] < dist) {
      idx++;
    }
    const segLen = cumLen[idx + 1] - cumLen[idx];
    const segT = (dist - cumLen[idx]) / segLen;
    const a = pts[idx];
    const b = pts[idx + 1];
    const tx = (b.x - a.x) / segLen;
    const ty = (b.y - a.y) / segLen;
    return {
      point: lerpPoint(a, b, segT),
      nx: -ty,
      ny: tx,
    };
  };

  const waveEnd = totalLen - tailLength;
  const halfWaves = Math.max(1, Math.round(waveEnd / (wavelength / 2)));
  const step = waveEnd / halfWaves;

  const parts: string[] = [`M ${fmtCoord(from.x)} ${fmtCoord(from.y)}`];

  for (let i = 0; i < halfWaves; i++) {
    const sMid = (i + 0.5) * step;
    const sEnd = (i + 1) * step;
    const mid = sampleAtDist(sMid);
    const end = sampleAtDist(sEnd);
    const sign = i % 2 === 0 ? 1 : -1;
    const cpx = mid.point.x + mid.nx * sign * amplitude * 2;
    const cpy = mid.point.y + mid.ny * sign * amplitude * 2;
    parts.push(
      `Q ${fmtCoord(cpx)} ${fmtCoord(cpy)} ${fmtCoord(end.point.x)} ${fmtCoord(end.point.y)}`
    );
  }

  parts.push(`L ${fmtCoord(to.x)} ${fmtCoord(to.y)}`);
  return parts.join(" ");
}

/**
 * Bearing angle in degrees [0, 360) from `from` toward `to`,
 * where 0 = up (-y), 90 = right (+x), 180 = down (+y), 270 = left (-x).
 */
export function angleBetween(from: Point, to: Point): number {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (dx === 0 && dy === 0) return 0;
  const deg = (Math.atan2(dx, -dy) * 180) / Math.PI;
  return ((deg % 360) + 360) % 360;
}

/**
 * Shortest-arc angular interpolation in degrees [0, 360).
 */
export function lerpAngle(fromDeg: number, toDeg: number, t: number): number {
  const c = clamp(t, 0, 1);
  const diff = ((((toDeg - fromDeg) % 360) + 540) % 360) - 180;
  return (((fromDeg + diff * c) % 360) + 360) % 360;
}
