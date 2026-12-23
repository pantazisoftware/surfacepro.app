/**
 * The house in the sample roof report (public/app/report-roof.webp, 1030 x 579 pixels). Its seven faces are traced from that
 * picture, corner by corner, in pixels. All lengths and areas on the roof page are computed from these corners.
 */
export type Spot = [number, number];

/** Feet of ground in one pixel of the picture. */
export const ROOF_FT_PER_PX = 500 / 1030 / 6.2;

const eaves = { left: 107, right: 934, top: 78, bottom: 466 };
const ridge: [Spot, Spot] = [[292, 268], [748, 268]];
const wing = { left: 600, right: 906, bottom: 542, top: [755, 318] as Spot, end: [755, 393] as Spot };
const [tl, tr, br, bl]: Spot[] = [[eaves.left, eaves.top], [eaves.right, eaves.top], [eaves.right, eaves.bottom], [eaves.left, eaves.bottom]];
const [wl, wr, wbr, wbl]: Spot[] = [[wing.left, eaves.bottom], [wing.right, eaves.bottom], [wing.right, wing.bottom], [wing.left, wing.bottom]];

/** Every face slopes on its own, so each one is a shape of its own. Clockwise. */
export const roofFaces: Spot[][] = [
  [tl, tr, ridge[1], ridge[0]],
  [tr, br, ridge[1]],
  [bl, ridge[0], ridge[1], br, wr, wing.top, wl],
  [bl, tl, ridge[0]],
  [wl, wing.top, wing.end, wbl],
  [wing.end, wbr, wbl],
  [wing.top, wr, wbr, wing.end],
];

/** Every line of the roof once: gutters, ridges, hips and valleys. */
export const roofLines = [...new Map(roofFaces.flatMap((corners) => corners.map((from, i): [string, [Spot, Spot]] => {
  const to = corners[(i + 1) % corners.length];
  return [[from, to].map(String).sort().join(" "), [from, to]];
}))).values()];

const area = (shape: Spot[]) => Math.abs(shape.reduce((sum, [x, y], i) => {
  const [nx, ny] = shape[(i + 1) % shape.length];
  return sum + x * ny - nx * y;
}, 0)) / 2;

/** What the app reads from the map: the footprint, as seen straight from above, in square feet. */
export const ROOF_FOOTPRINT_FT2 = roofFaces.reduce((sum, face) => sum + area(face), 0) * ROOF_FT_PER_PX ** 2;

/** From the front gutter to the line under the ridge, measured flat, in feet. */
export const ROOF_RUN_FT = (eaves.bottom - ridge[0][1]) * ROOF_FT_PER_PX;
