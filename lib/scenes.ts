/*
 * Photos the camera animation can measure. Each one looks straight ahead, so the sides of the floor meet at the vanishing
 * point. With the horizon, the camera height and the focal length, any spot on the ground, in meters, becomes a spot in
 * the picture: everything drawn on the floor goes through project() and lies on it in true perspective.
 */
export type Spot = [number, number];

type Photo = {
  /** Files are `/app/<name>-1200.webp` and `/app/<name>-2400.webp`. */
  name: string;
  /** Size of the picture in its own units; every other position below uses them. */
  w: number;
  h: number;
  horizon: number;
  center: number;
  focal: number;
  /** Where the near edge of the floor sits in the picture. */
  nearEdge: number;
  /** Meters: camera height, and where the floor's left edge is, measured from the middle of the view. */
  camera: number;
  left: number;
  /** Meters from the front left, across and away from the camera, in the order they are tapped. */
  corners: Spot[];
  /** Where the result card sits on the floor. */
  card: Spot;
  /** Sides whose length sits off the middle (0 to 1 along the side), and sides too short to label on a phone. */
  labels?: Record<number, number>;
  minor?: number[];
  /** Little height on a phone, so the card shows the area only. */
  flat?: boolean;
  /** Outlines of what stands in front of the floor's edges, so lines and dots pass behind it. */
  front: string;
};

/** A steady little offset per dot, the same on the server and in every browser. */
const uneven = (n: number) => (Math.imul(n + 1, 0x9e3779b1) >>> 20) / 4096 - 0.5;

const distance = (a: Spot, b: Spot) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** Inside the outline and at least `margin` meters from every side. */
function inside([x, y]: Spot, outline: Spot[], margin: number) {
  let hit = false;
  for (let i = 0; i < outline.length; i++) {
    const [a, b] = [outline[i], outline[(i + 1) % outline.length]];
    if (a[1] > y !== b[1] > y && x < a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1])) hit = !hit;
    const t = Math.min(1, Math.max(0, ((x - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / distance(a, b) ** 2));
    if (distance([x, y], [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) < margin) return false;
  }
  return hit;
}

function build({ flat: tight = false, labels = {}, minor = [], ...photo }: Photo) {
  const { focal, camera, center, horizon, left, corners } = photo;
  const near = (focal * camera) / (photo.nearEdge - horizon);
  const project = (x: number, y: number): Spot => [center + (focal * (left + x)) / (near + y), horizon + (focal * camera) / (near + y)];
  /** Size in the picture of a flat circle of `radius` meters lying at `y`. */
  const disc = (radius: number, y: number): Spot => [(radius * focal) / (near + y), (radius * focal * camera) / (near + y) ** 2];

  const next = (i: number) => corners[(i + 1) % corners.length];
  const width = Math.max(...corners.map(([x]) => x));
  const depth = Math.max(...corners.map(([, y]) => y));
  const sides = corners.map((a, i) => {
    const b = next(i);
    const t = labels[i] ?? 0.5;
    const [pa, pb] = [project(...a), project(...b)];
    return { length: distance(a, b), label: [pa[0] + (pb[0] - pa[0]) * t, pa[1] + (pb[1] - pa[1]) * t] as Spot, minor: minor.includes(i) };
  });
  const area = Math.abs(corners.reduce((sum, a, i) => sum + a[0] * next(i)[1] - next(i)[0] * a[1], 0)) / 2;

  // Depth points the way a LiDAR scan leaves them: rows of fine dots, a little uneven, wider apart further away.
  const rows: { y: number; size: number; d: string }[] = [];
  const columns = Math.round(width / 0.112);
  const gap = (width - 0.18) / (columns - 1);
  for (let y = 0.09; y < depth - 0.05; y += gap * 1.045 * (0.35 + (0.65 * (near + y)) / near)) {
    let d = "";
    for (let c = 0; c < columns; c++) {
      const n = rows.length * columns + c;
      const spot: Spot = [0.09 + c * gap + uneven(n) * gap * 0.32, y + uneven(n + 5000) * gap * 0.32];
      if (!inside(spot, corners, 0.05)) continue;
      const [px, py] = project(...spot);
      d += `M${px.toFixed(1)} ${py.toFixed(1)}h.01`;
    }
    rows.push({ y, size: (gap * 0.168 * focal) / (near + y), d });
  }

  return { ...photo, tight, project, disc, depth, sides, area, rows, drawn: corners.map(([x, y]) => project(x, y)), start: [photo.card[0], depth * 0.27] as Spot };
}

const alcove: Photo = {
  name: "alcove",
  w: 1600, h: 996, horizon: -3.8, center: 800, focal: 1050, nearEdge: 841.5,
  camera: 3.0168, left: -2.3006, card: [2.3, 1.2],
  corners: [[0, 0], [0, 3.009], [1.112, 3.014], [1.101, 6.173], [3.709, 6.176], [3.692, 2.598], [4.603, 1.407], [4.594, 0]],
  labels: { 3: 0.42 }, minor: [1, 2, 3, 4, 5], flat: true,
  // The lounge chair.
  front: "M845 242 848 241 847.5 234 850 232 885 233 919 231.5 922 236V268L924.5 279 922.5 282.5 930 294 931 300 930.5 345.5 849.5 346 845.5 326Z",
};

const terrace: Photo = {
  name: "terrace",
  w: 1600, h: 996, horizon: 106.8, center: 800, focal: 1000, nearEdge: 845.4,
  camera: 2.6146, left: -2.4357, card: [2.4, 1.3],
  corners: [[1.118, 0], [0, 1.31], [0.018, 3.539], [1.328, 6.461], [3.561, 6.457], [3.563, 3.222], [4.876, 3.227], [4.87, 0]],
  labels: { 3: 0.42 }, minor: [0, 1, 2, 3, 4, 5], flat: true,
  // The lounge chair, down to its legs.
  front:
    "M832.5 300 834 295 840 293.5 865 296 899 294.5 902.5 297 903 310 902 325V334L900.5 337 906 346 912.5 355 913 362 911.5 369 912 396H905.5V377H844L843.5 396 836 396.5 834.5 395V370L832.5 369Z",
};

const photos = { alcove, terrace };
export type SceneName = keyof typeof photos;

const built = new Map<SceneName, ReturnType<typeof build>>();

/** Worked out once, and only for the scene a page shows. */
export function getScene(name: SceneName) {
  const scene = built.get(name) ?? build(photos[name]);
  built.set(name, scene);
  return scene;
}
