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
