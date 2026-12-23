/** Longitude, latitude and, where the file has it, the height in meters. */
export type Pos = [lon: number, lat: number, height?: number];

/** One named thing in a map file. It can hold several places, lines and areas at once, as KML and GeoJSON allow. */
export type Shape = {
  name: string;
  note?: string;
  /** "#rrggbb" */
  color?: string;
  /** Further columns of the file: attributes of a shapefile, properties in GeoJSON. */
  data?: Record<string, string>;
  points: Pos[];
  lines: Pos[][];
  /** Each area is its outline followed by its holes. The first point is not repeated at the end. */
  areas: Pos[][][];
};

export const shape = (name = ""): Shape => ({ name, points: [], lines: [], areas: [] });
export const isEmpty = (s: Shape) => !s.points.length && !s.lines.length && !s.areas.length;
export const allPoints = (s: Shape) => [...s.points, ...s.lines.flat(), ...s.areas.flat(2)];
export const countPoints = (s: Shape) => s.points.length + s.lines.reduce((n, l) => n + l.length, 0) + s.areas.reduce((n, a) => n + a.reduce((m, r) => m + r.length, 0), 0);

/** Why a file could not be read. Each has a sentence of its own in every language (geo.errors). */
export type Problem = "unknown" | "empty" | "link" | "grid" | "broken" | "big";
export class GeoError extends Error {
  constructor(readonly problem: Problem) { super(problem); }
}

export const samePlace = (a: Pos, b: Pos) => a[0] === b[0] && a[1] === b[1];
/** An outline without its first point repeated at the end. */
export const openRing = (ring: Pos[]) => (ring.length > 1 && samePlace(ring[0], ring[ring.length - 1]) ? ring.slice(0, -1) : ring);
export const closeRing = (ring: Pos[]) => [...ring, ring[0]];

/** Twice the signed area in degrees. Above zero, the outline runs counterclockwise. */
export const turn = (ring: Pos[]) => ring.reduce((sum, [x, y], i) => {
  const [nx, ny] = ring[(i + 1) % ring.length];
  return sum + (x - ring[0][0]) * (ny - ring[0][1]) - (nx - ring[0][0]) * (y - ring[0][1]);
}, 0);

export function contains(ring: ArrayLike<number>[], x: number, y: number) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [[ax, ay], [bx, by]] = [ring[i], ring[j]] as [number[], number[]];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}
