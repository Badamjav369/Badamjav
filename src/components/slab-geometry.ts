/**
 * Outline of an isometric slab with softly rounded corners.
 *
 * The top face is a rounded square laid flat (face coordinates u, v), seen isometrically:
 *   x = hw + 0.866 (u - v),  y = 0.5 (u + v).
 * The sides are that outline pushed down by the slab's depth.
 */

export interface SlabShape {
  /** Top face, as SVG polygon points. */
  top: string;
  /** The two visible sides together (the band under the front edges). */
  band: string;
  /** Front edges of the top face, for the light catching the rim. */
  rim: string;
  /** Everything: top and sides. */
  hull: string;
  /** The top face moved down by `dy`, for shadows. */
  shifted: (dy: number) => string;
  /** The front edges moved down by `dy`, for shading lines along the sides. */
  frontAt: (dy: number) => string;
}

type P = [number, number];

const fmt = (list: P[]) => list.map(([x, y]) => `${+x.toFixed(2)},${+y.toFixed(2)}`).join(' ');

export function slabShape(size: number, depth: number, radius = size * 0.09): SlabShape {
  const hw = size * 0.866;
  const r = Math.min(radius, size / 2);
  const steps = 8;

  // Walk the rounded square in face coordinates.
  const face: P[] = [];
  const corners: [number, number, number][] = [
    [size - r, r, -90], // back-right
    [size - r, size - r, 0], // front
    [r, size - r, 90], // left
    [r, r, 180], // back
  ];
  for (const [cu, cv, start] of corners) {
    for (let k = 0; k <= steps; k++) {
      const a = ((start + (90 * k) / steps) * Math.PI) / 180;
      face.push([cu + r * Math.cos(a), cv + r * Math.sin(a)]);
    }
  }
  const top: P[] = face.map(([u, v]) => [hw + 0.866 * (u - v), 0.5 * (u + v)]);

  // Front edges: from the leftmost point to the rightmost one, through the lowest.
  let left = 0;
  let right = 0;
  let low = 0;
  top.forEach(([x, y], i) => {
    if (x < top[left][0]) left = i;
    if (x > top[right][0]) right = i;
    if (y > top[low][1]) low = i;
  });
  const walk = (from: number, to: number, dir: 1 | -1) => {
    const out: P[] = [];
    for (let i = from; ; i = (i + dir + top.length) % top.length) {
      out.push(top[i]);
      if (i === to) break;
    }
    return out;
  };
  const forward = walk(left, right, 1);
  const front = forward.some((p) => p === top[low]) ? forward : walk(left, right, -1);

  const down = (list: P[], dy: number): P[] => list.map(([x, y]) => [x, y + dy]);
  const band = [...front, ...down(front, depth).reverse()];

  return {
    top: fmt(top),
    band: fmt(band),
    rim: fmt(front),
    hull: fmt(convexHull([...top, ...down(top, depth)])),
    shifted: (dy: number) => fmt(down(top, dy)),
    frontAt: (dy: number) => fmt(down(front, dy)),
  };
}

/** Monotone chain convex hull. */
function convexHull(points: P[]): P[] {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: P, a: P, b: P) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: P[] = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: P[] = [];
  for (const p of [...pts].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}
