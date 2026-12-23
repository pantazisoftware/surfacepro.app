import { ROOF_FT_PER_PX, roofFaces } from "./roof";
import { M2_PER_ACRE, M2_PER_FT2, M_PER_FT, num } from "./units";

type Spot = [number, number];

/** A sample measurement and the piece of an aerial picture it was made on. Corners are in the picture's own units. */
export type Report = {
  name: string;
  date: string;
  short: string;
  place: Spot;
  map: { src: string; x: number; y: number; width: number; height: number };
  /** Meters of ground in one unit of the picture. */
  scale: number;
  shapes: { color: string; corners: Spot[] }[];
  area: (m2: number, metric: boolean) => string;
};

/** From the palette in the app. */
const colors = ["#007aff", "#34c759", "#ff9500"];
const roofColors = ["#007aff", "#ff9500", "#34c759", "#af52de", "#ff2d55", "#5856d6", "#30b0c7"];

export const reports = {
  land: {
    name: "Hill Farm",
    date: "December 12, 2026 at 10:24 AM",
    short: "Dec 12, 2026 at 10:24 AM",
    place: [38.441652, -96.563718],
    map: { src: "/app/report-land.webp", x: -10, y: 40, width: 1690, height: (1690 * 200) / 515 },
    scale: 3 * M_PER_FT,
    shapes: [
      [[599, 199], [793, 160], [980, 232], [1026, 409], [839, 526], [708, 452], [593, 495], [643, 351]],
      [[824, 150], [838, 62], [1112, 62], [1090, 142], [1012, 198], [946, 203]],
      [[702, 478], [806, 530], [690, 618], [582, 672], [566, 610], [594, 522]],
    ].map((corners, i) => ({ color: colors[i], corners: corners as Spot[] })),
    area: (m2: number, metric: boolean) => (metric ? `${num(m2 / 10000, 2)} ha` : `${num(m2 / M2_PER_ACRE, 2)} ac`),
  },
  roof: {
    name: "Main house roof",
    date: "December 9, 2026 at 2:12 PM",
    short: "Dec 9, 2026 at 2:12 PM",
    place: [38.452914, -96.558127],
    map: { src: "/app/report-roof.webp", x: 0, y: 0, width: 1030, height: 579 },
    scale: ROOF_FT_PER_PX * M_PER_FT,
    shapes: roofFaces.map((corners, i) => ({ color: roofColors[i], corners })),
    area: (m2: number, metric: boolean) => (metric ? `${num(m2, 2)} m²` : `${num(m2 / M2_PER_FT2, 2)} ft²`),
  },
} satisfies Record<string, Report>;
