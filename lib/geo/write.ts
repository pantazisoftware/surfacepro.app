import { toUtm, utmZone } from "./projection";
import { allPoints, closeRing, type Pos, type Shape } from "./shapes";
import { writeShp } from "./shp";
import { zip, type Bytes } from "./zip";

/** What the converter can write, in the order it offers them. */
export const formats = [
  { id: "kml", label: "KML", type: "application/vnd.google-earth.kml+xml" },
  { id: "kmz", label: "KMZ", type: "application/vnd.google-earth.kmz" },
  { id: "gpx", label: "GPX", type: "application/gpx+xml" },
  { id: "geojson", label: "GeoJSON", type: "application/geo+json" },
  { id: "shp", label: "Shapefile", type: "application/zip" },
  { id: "csv", label: "CSV", type: "text/csv" },
  { id: "dxf", label: "DXF", type: "application/dxf" },
  { id: "wkt", label: "WKT", type: "text/plain" },
] as const;
export type Format = (typeof formats)[number]["id"];

const bytes = (s: string) => new TextEncoder().encode(s) as Bytes;
/** Characters that XML does not allow are left out. */
const xml = (s: string) => s.replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Eight decimals are about a millimeter. */
const deg = (v: number) => String(+v.toFixed(8));
const high = (v: number) => String(+v.toFixed(3));

export type Look = { color?: string; fill?: number };

/** Turns shapes into a file. `name` comes without an ending. */
export async function write(format: Format, shapes: Shape[], name: string, look?: Look): Promise<{ name: string; blob: Blob }> {
  const { type } = formats.find((f) => f.id === format)!;
  const file = name.normalize("NFC").replace(/[\\/:*?"<>|\p{Cc}]+/gu, "-").trim().slice(0, 80) || "map";
  const save = (content: BlobPart, end: string = format) => ({ name: `${file}.${end}`, blob: new Blob([content], { type }) });
  switch (format) {
    case "kml": return save(writeKml(shapes, name, look));
    case "kmz": return save(await zip([["doc.kml", bytes(writeKml(shapes, name, look))]]));
    case "gpx": return save(writeGpx(shapes, name));
    case "geojson": return save(writeGeoJson(shapes));
    case "shp": return save(await zip(writeShp(shapes, file)), "zip");
    case "csv": return save(writeCsv(shapes));
    case "wkt": return save(shapes.map(writeWkt).join("\n") + "\n");
    case "dxf": {
      const { text, zone } = writeDxf(shapes);
      return save(text, `utm${zone}.dxf`);
    }
  }
}

export function writeKml(shapes: Shape[], name: string, { color, fill = 0.3 }: Look = {}) {
  const line = (list: Pos[]) => list.map(([lon, lat, h]) => `${deg(lon)},${deg(lat)}${h === undefined ? "" : `,${high(h)}`}`).join(" ");
  const ring = (r: Pos[]) => `<LinearRing><coordinates>${line(closeRing(r))}</coordinates></LinearRing>`;
  const colors = [...new Set(shapes.map((s) => color ?? s.color ?? "#0071e3"))];
  const mixed = (hex: string, opacity: number) => `${Math.round(opacity * 255).toString(16).padStart(2, "0")}${hex.slice(5, 7)}${hex.slice(3, 5)}${hex.slice(1, 3)}`;
  const styles = colors.map((c, i) => `    <Style id="s${i}">
      <IconStyle><color>${mixed(c, 1)}</color><Icon><href>https://maps.google.com/mapfiles/kml/paddle/wht-blank.png</href></Icon></IconStyle>
      <LineStyle><color>${mixed(c, 1)}</color><width>3</width></LineStyle>
      <PolyStyle><color>${mixed(c, fill)}</color></PolyStyle>
    </Style>`);
  const marks = shapes.map((s) => {
    const parts = [
      ...s.points.map((p) => `<Point><coordinates>${line([p])}</coordinates></Point>`),
      ...s.lines.map((l) => `<LineString><tessellate>1</tessellate><coordinates>${line(l)}</coordinates></LineString>`),
      ...s.areas.map(([outline, ...holes]) => `<Polygon><outerBoundaryIs>${ring(outline)}</outerBoundaryIs>${holes.map((h) => `<innerBoundaryIs>${ring(h)}</innerBoundaryIs>`).join("")}</Polygon>`),
    ];
    const data = Object.entries(s.data ?? {}).map(([key, value]) => `<Data name="${xml(key)}"><value>${xml(value)}</value></Data>`).join("");
    return `    <Placemark>
      ${s.name ? `<name>${xml(s.name)}</name>\n      ` : ""}${s.note ? `<description>${xml(s.note)}</description>\n      ` : ""}<styleUrl>#s${colors.indexOf(color ?? s.color ?? "#0071e3")}</styleUrl>
      ${data ? `<ExtendedData>${data}</ExtendedData>\n      ` : ""}${parts.length > 1 ? `<MultiGeometry>${parts.join("")}</MultiGeometry>` : parts[0]}
    </Placemark>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${xml(name)}</name>
${[...styles, ...marks].join("\n")}
  </Document>
</kml>
`;
}

/** GPX knows places and tracks. An area becomes a track that ends where it starts. */
function writeGpx(shapes: Shape[], name: string) {
  const about = (s: Shape) => `${s.name ? `<name>${xml(s.name)}</name>` : ""}${s.note ? `<desc>${xml(s.note)}</desc>` : ""}`;
  const point = (tag: string, [lon, lat, h]: Pos, more = "") => `<${tag} lat="${deg(lat)}" lon="${deg(lon)}">${h === undefined ? "" : `<ele>${high(h)}</ele>`}${more}</${tag}>`;
  const places = shapes.flatMap((s) => s.points.map((p) => `  ${point("wpt", p, about(s))}`));
  const tracks = shapes.flatMap((s) => {
    const lines = [...s.lines, ...s.areas.flat().map(closeRing)];
    return lines.length ? [`  <trk>${about(s)}\n${lines.map((l) => `    <trkseg>\n${l.map((p) => `      ${point("trkpt", p)}`).join("\n")}\n    </trkseg>`).join("\n")}\n  </trk>`] : [];
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="surfacepro.app" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>${xml(name)}</name></metadata>
${[...places, ...tracks].join("\n")}
</gpx>
`;
}

/** The parts of a shape as single geometries, or one "Multi" geometry for each kind with several parts. */
function geometries(s: Shape): { type: string; coordinates: unknown }[] {
  const pos = ([lon, lat, h]: Pos) => (h === undefined ? [+deg(lon), +deg(lat)] : [+deg(lon), +deg(lat), +high(h)]);
  // Outlines run counterclockwise, holes clockwise.
  const area = (rings: Pos[][]) => rings.map((ring, i) => closeRing(ccw(ring) === !i ? ring : [...ring].reverse()).map(pos));
  const one = (type: string, list: unknown[]) => (list.length ? [list.length > 1 ? { type: `Multi${type}`, coordinates: list } : { type, coordinates: list[0] }] : []);
  return [...one("Point", s.points.map(pos)), ...one("LineString", s.lines.map((l) => l.map(pos))), ...one("Polygon", s.areas.map(area))];
}
const ccw = (ring: Pos[]) => ring.reduce((sum, [x, y], i) => sum + (x - ring[0][0]) * (ring[(i + 1) % ring.length][1] - ring[0][1]) - (ring[(i + 1) % ring.length][0] - ring[0][0]) * (y - ring[0][1]), 0) > 0;

function writeGeoJson(shapes: Shape[]) {
  const features = shapes.map((s) => {
    const all = geometries(s);
    const look = !s.color ? {} : s.areas.length ? { stroke: s.color, fill: s.color } : s.lines.length ? { stroke: s.color } : { "marker-color": s.color };
    return { type: "Feature", properties: { ...(s.name && { name: s.name }), ...(s.note && { description: s.note }), ...s.data, ...look }, geometry: all.length > 1 ? { type: "GeometryCollection", geometries: all } : all[0] };
  });
  return `${JSON.stringify({ type: "FeatureCollection", features }, null, 1)}\n`;
}

/** One row for each point, so a spreadsheet shows everything and the table can be turned back into shapes. */
function writeCsv(shapes: Shape[]) {
  const keys = [...new Set(shapes.flatMap((s) => Object.keys(s.data ?? {})))];
  // A cell that starts like a formula gets a mark in front, so a file from a stranger cannot make a spreadsheet run one.
  const cell = (v: string) => {
    const safe = /^[=+@]|^-(?!\d+(\.\d+)?$)/.test(v) ? `'${v}` : v;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  };
  const rows = shapes.flatMap((s, n) => {
    const row = (type: string, part: number, ring: number, [lon, lat, h]: Pos, i: number) => [s.name, s.note ?? "", type, n + 1, part + 1, ring + 1, i + 1, deg(lat), deg(lon), h === undefined ? "" : high(h), ...keys.map((k) => s.data?.[k] ?? "")].map((v) => cell(String(v))).join(",");
    return [
      ...s.points.map((p, i) => row("point", 0, 0, p, i)),
      ...s.lines.flatMap((l, part) => l.map((p, i) => row("line", part, 0, p, i))),
      ...s.areas.flatMap((a, part) => a.flatMap((r, ring) => r.map((p, i) => row("area", part, ring, p, i)))),
    ];
  });
  // The mark at the start tells Excel that the text is UTF-8.
  return `\uFEFF${[["name", "description", "type", "shape", "part", "ring", "point", "latitude", "longitude", "height", ...keys].map(cell).join(","), ...rows].join("\r\n")}\r\n`;
}

export function writeWkt(s: Shape) {
  const solid = allPoints(s).every((p) => p[2] !== undefined);
  const list = (v: unknown): string => (typeof (v as number[])[0] === "number" ? (v as number[]).slice(0, solid ? 3 : 2).join(" ") : (v as unknown[]).map((inner) => (typeof (inner as number[])[0] === "number" ? list(inner) : `(${list(inner)})`)).join(", "));
  const all = geometries(s).map(({ type, coordinates }) => `${type.toUpperCase()}${solid ? " Z" : ""} (${list(coordinates)})`);
  return all.length > 1 ? `GEOMETRYCOLLECTION${solid ? " Z" : ""} (${all.join(", ")})` : all[0];
}

/** A drawing in meters for CAD programs, in the UTM zone around the middle of the file. Written as DXF R12, which all of them open. */
function writeDxf(shapes: Shape[]) {
  const points = shapes.flatMap(allPoints);
  const middle = [0, 1].map((i) => { const [lo, hi] = points.reduce(([a, b], p) => [Math.min(a, p[i]!), Math.max(b, p[i]!)], [Infinity, -Infinity]); return (lo + hi) / 2; });
  const zone = utmZone(middle as unknown as Pos);
  const project = toUtm(zone);
  const ascii = (s: string) => s.replace(/[\r\n]+/g, " ").replace(/[^\x20-\x7e]/g, (c) => `\\U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}`);
  const out: (string | number)[] = [];
  const put = (...pairs: (string | number)[]) => out.push(...pairs);
  const place = (p: Pos) => { const [x, y] = project(p); put(10, x.toFixed(4), 20, y.toFixed(4), 30, (p[2] ?? 0).toFixed(3)); };
  const label = (s: Shape, p: Pos, height: number) => { if (s.name) { put(0, "TEXT", 8, "NAMES"); place(p); put(40, height.toFixed(3), 1, ascii(s.name)); } };
  const corners = points.map((p) => project(p));
  const span = (i: 0 | 1) => { const [lo, hi] = corners.reduce(([a, b], p) => [Math.min(a, p[i]), Math.max(b, p[i])], [Infinity, -Infinity]); return [lo, hi]; };
  const [[x0, x1], [y0, y1]] = [span(0), span(1)];
  const size = Math.max(0.5, Math.max(x1 - x0, y1 - y0) / 80);
  const polyline = (layer: string, line: Pos[], closed: boolean) => {
    const solid = line.some((p) => p[2]);
    put(0, "POLYLINE", 8, layer, 66, 1, 10, "0.0", 20, "0.0", 30, "0.0", 70, (closed ? 1 : 0) + (solid ? 8 : 0));
    for (const p of line) {
      put(0, "VERTEX", 8, layer);
      place(solid ? p : [p[0], p[1]]);
      if (solid) put(70, 32);
    }
    put(0, "SEQEND", 8, layer);
  };
  put(999, `Meters, WGS 84 / UTM zone ${zone.zone}${zone.south ? "S" : "N"}`, 0, "SECTION", 2, "HEADER", 9, "$ACADVER", 1, "AC1009", 9, "$EXTMIN", 10, x0.toFixed(4), 20, y0.toFixed(4), 30, "0.0", 9, "$EXTMAX", 10, x1.toFixed(4), 20, y1.toFixed(4), 30, "0.0", 0, "ENDSEC");
  put(0, "SECTION", 2, "TABLES", 0, "TABLE", 2, "LAYER", 70, 4);
  for (const [name, color] of [["AREAS", 5], ["LINES", 3], ["POINTS", 1], ["NAMES", 7]] as const) put(0, "LAYER", 2, name, 70, 0, 62, color, 6, "CONTINUOUS");
  put(0, "ENDTAB", 0, "ENDSEC", 0, "SECTION", 2, "ENTITIES");
  for (const s of shapes) {
    s.points.forEach((p) => { put(0, "POINT", 8, "POINTS"); place(p); label(s, p, size); });
    s.lines.forEach((l, i) => { polyline("LINES", l, false); if (!i) label(s, l[0], size); });
    s.areas.forEach((a, i) => { a.forEach((r) => polyline("AREAS", r, true)); if (!i) label(s, a[0][0], size); });
  }
  put(0, "ENDSEC", 0, "EOF");
  return { text: `${out.join("\r\n")}\r\n`, zone: `${zone.zone}${zone.south ? "s" : "n"}` };
}
