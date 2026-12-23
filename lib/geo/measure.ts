import type { Pos, Shape } from "./shapes";

/** The WGS 84 ellipsoid, the one GPS uses. */
export const A = 6378137;
export const F = 1 / 298.257223563;
const E2 = F * (2 - F);
const E = Math.sqrt(E2);
const RAD = Math.PI / 180;

/** Longitudes that do not jump from 180 to -180 on the way. */
const unwrap = (line: Pos[]) => {
  let last = line[0]?.[0] ?? 0;
  return line.map(([lon, lat]): [number, number] => {
    last = lon - 360 * Math.round((lon - last) / 360);
    return [last, lat];
  });
};

/** How far north a latitude is on a map that keeps every area true to the ellipsoid. */
const equalArea = (lat: number) => {
  const s = Math.sin(lat * RAD);
  return (A * (1 - E2) * (s / (1 - E2 * s * s) + Math.atanh(E * s) / E)) / 2;
};

function ringArea(ring: Pos[]) {
  const flat = unwrap(ring).map(([lon, lat]) => [lon * RAD * A, equalArea(lat)]);
  const [ox, oy] = flat[0] ?? [0, 0];
  return Math.abs(flat.reduce((sum, [x, y], i) => {
    const [nx, ny] = flat[(i + 1) % flat.length];
    return sum + (x - ox) * (ny - oy) - (nx - ox) * (y - oy);
  }, 0) / 2);
}

/** Square meters inside an outline, without its holes. */
export const areaOf = ([outline, ...holes]: Pos[][]) => Math.max(0, ringArea(outline) - holes.reduce((sum, hole) => sum + ringArea(hole), 0));

/** Meters between two places along the ellipsoid (Vincenty). */
export function distance([lon1, lat1]: Pos, [lon2, lat2]: Pos) {
  if (lon1 === lon2 && lat1 === lat2) return 0;
  const b = A * (1 - F);
  const L = (lon2 - lon1 - 360 * Math.round((lon2 - lon1) / 360)) * RAD;
  const [u1, u2] = [lat1, lat2].map((lat) => Math.atan((1 - F) * Math.tan(lat * RAD)));
  const [s1, c1, s2, c2] = [Math.sin(u1), Math.cos(u1), Math.sin(u2), Math.cos(u2)];
  let l = L;
  for (let i = 0; i < 100; i++) {
    const [sl, cl] = [Math.sin(l), Math.cos(l)];
    const ss = Math.hypot(c2 * sl, c1 * s2 - s1 * c2 * cl);
    if (!ss) return 0;
    const cs = s1 * s2 + c1 * c2 * cl;
    const sigma = Math.atan2(ss, cs);
    const sa = (c1 * c2 * sl) / ss;
    const ca2 = 1 - sa * sa;
    const cm = ca2 ? cs - (2 * s1 * s2) / ca2 : 0;
    const C = (F / 16) * ca2 * (4 + F * (4 - 3 * ca2));
    const next = L + (1 - C) * F * sa * (sigma + C * ss * (cm + C * cs * (2 * cm * cm - 1)));
    if (Math.abs(next - l) < 1e-12) {
      const k = (ca2 * (A * A - b * b)) / (b * b);
      const P = 1 + (k / 16384) * (4096 + k * (-768 + k * (320 - 175 * k)));
      const Q = (k / 1024) * (256 + k * (-128 + k * (74 - 47 * k)));
      return b * P * (sigma - Q * ss * (cm + (Q / 4) * (cs * (2 * cm * cm - 1) - (Q / 6) * cm * (4 * ss * ss - 3) * (4 * cm * cm - 3))));
    }
    l = next;
  }
  // Two places almost opposite each other on the globe: half a turn along the sphere is close enough.
  const h = Math.sin(((lat2 - lat1) * RAD) / 2) ** 2 + Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin(L / 2) ** 2;
  return 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(h)));
}

export const lengthOf = (line: Pos[], closed = false) => line.reduce((sum, p, i) => (i || closed ? sum + distance(line[(i || line.length) - 1], p) : sum), 0);

export type Size = {
  kind: "area" | "line" | "point";
  /** Square meters. For a line that ends where it starts: the area it encloses. */
  area: number;
  /** Meters around all areas and holes, or along all lines. */
  length: number;
};

export function sizeOf(s: Shape): Size {
  const lines = s.lines.reduce((sum, line) => sum + lengthOf(line), 0);
  if (s.areas.length) return { kind: "area", area: s.areas.reduce((sum, a) => sum + areaOf(a), 0), length: s.areas.flat().reduce((sum, ring) => sum + lengthOf(ring, true), 0) };
  if (s.lines.length) {
    const loops = s.lines.filter((l) => l.length > 3 && l[0][0] === l[l.length - 1][0] && l[0][1] === l[l.length - 1][1]);
    return { kind: "line", area: loops.reduce((sum, l) => sum + ringArea(l), 0), length: lines };
  }
  return { kind: "point", area: 0, length: 0 };
}
