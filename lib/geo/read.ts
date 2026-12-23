import { fromWeb } from "./projection";
import { allPoints, GeoError, isEmpty, openRing, shape, type Pos, type Shape } from "./shapes";
import { checkDegrees, nameKey, readShp } from "./shp";
import { unzip, type Bytes } from "./zip";

/** Reads every map file this site knows. The kind is told from the content, since names are often wrong or missing on phones. */
export async function readFiles(files: File[]): Promise<Shape[]> {
  if (files.reduce((sum, f) => sum + f.size, 0) > 200e6) throw new GeoError("big");
  return readAll(new Map(await Promise.all(files.map(async (f): Promise<[string, Bytes]> => [f.name, new Uint8Array(await f.arrayBuffer())]))));
}

const ending = (name: string) => name.slice(name.lastIndexOf(".") + 1).toLowerCase();
/** The files that belong to a shapefile. On their own they hold no shapes. */
const beside = /\.(dbf|shx|prj|cpg|sbn|sbx|qpj|qmd|xml)$/i;

async function readAll(files: Map<string, Bytes>): Promise<Shape[]> {
  const shapes: Shape[] = [];
  let problem: GeoError | undefined;
  for (const [name, bytes] of files) {
    if (beside.test(name) && (files.size > 1 || ending(name) !== "xml")) continue;
    try {
      shapes.push(...await readOne(name, bytes, files));
    } catch (error) {
      if (!(error instanceof GeoError)) throw error;
      problem ??= error;
    }
  }
  const found = shapes.filter((s) => !isEmpty(s));
  if (!found.length) throw problem ?? new GeoError(files.size ? "empty" : "unknown");
  return found;
}

async function readOne(name: string, bytes: Bytes, files: Map<string, Bytes>): Promise<Shape[]> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const start = bytes.length > 100 ? view.getUint32(0) : 0;
  if (start === 0x504b0304) return readAll(await unzip(bytes, (inside) => /\.(kml|gpx|geojson|json|csv|wkt|shp|dbf|prj|cpg)$/i.test(inside)));
  if (start === 9994) {
    const twin = (end: string) => [...files].find(([other]) => other.toLowerCase() === name.toLowerCase().replace(/shp$/, end))?.[1];
    const [dbf, prj, cpg] = [twin("dbf"), twin("prj"), twin("cpg")];
    const shapes = readShp({ shp: bytes, dbf, prj: prj && decode(prj), cpg: cpg && decode(cpg) });
    return checkDegrees(shapes);
  }
  if (bytes.subarray(0, 2000).includes(0) && !(bytes[0] >= 0xfe && bytes[1] >= 0xfe)) throw new GeoError("unknown");
  return readText(decode(bytes));
}

function decode(bytes: Bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder("utf-16le").decode(bytes);
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder("utf-16be").decode(bytes);
  const named = new TextDecoder("latin1").decode(bytes.subarray(0, 200)).match(/<\?xml[^>]*encoding=["']([\w-]+)["']/)?.[1];
  for (const label of [named, "utf-8"]) {
    try {
      if (label) return new TextDecoder(label, { fatal: true }).decode(bytes);
    } catch { /* The next one, then. */ }
  }
  return new TextDecoder("windows-1252").decode(bytes);
}

/** Reads KML, GPX, GeoJSON, WKT, CSV or plain coordinates. `lonFirst` is for plain coordinates that start with the longitude. */
export function readText(input: string, lonFirst = false): Shape[] {
  const text = input.replace(/^\uFEFF/, "").trim();
  if (!text) throw new GeoError("empty");
  if (text[0] === "<") return checkDegrees(readXml(text));
  if (text[0] === "{" || /^\[\s*\{/.test(text)) return readJson(text);
  if (/^(SRID=\d+;)?\s*(MULTI)?(POINT|LINESTRING|POLYGON|GEOMETRYCOLLECTION)\s*(ZM|Z|M)?\s*(\(|EMPTY)/i.test(text)) return checkDegrees(text.split(/;?\s*[\r\n]+(?=\s*(?:SRID=|MULTI|POINT|LINESTRING|POLYGON|GEOMETRY))/i).map(readWkt));
  return checkDegrees(readTable(text, lonFirst));
}

/* -------------------------------------------------------------- KML, GPX */

/** Names of letters that web pages know and KML does not, such as &eacute;. */
const letter = (whole: string, name: string) => (/^(amp|lt|gt|quot|apos)$/.test(name) ? whole : new DOMParser().parseFromString(whole, "text/html").body.textContent?.replace("&", "&amp;") || whole);

function parseXml(source: string): Document {
  const parse = (text: string) => new DOMParser().parseFromString(text, "application/xml");
  const failed = (doc: Document) => doc.getElementsByTagName("parsererror").length > 0;
  const first = parse(source);
  if (!failed(first)) return first;
  // Two mistakes are common in files from other programs: prefixes that are never declared, and a bare & or an HTML entity.
  const missing = [...new Set([...source.matchAll(/<([A-Za-z_][\w.-]*):|\s([A-Za-z_][\w.-]*):[\w.-]+\s*=/g)].map((m) => m[1] ?? m[2]))].filter((p) => p !== "xml" && p !== "xmlns" && !source.includes(`xmlns:${p}=`));
  const second = parse(source.split(/(<!\[CDATA\[[\s\S]*?\]\]>)/).map((part, i) => (i % 2 ? part : part.replace(/&([a-z]+\d*);/gi, letter).replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);)/gi, "&amp;"))).join("")
    .replace(/<([A-Za-z_][\w.-]*)(?=[\s>])/, (tag) => tag + missing.map((p) => ` xmlns:${p}="urn:${p}"`).join("")));
  if (failed(second)) throw new GeoError("broken");
  return second;
}

const inside = (el: Element | Document, name: string) => [...el.getElementsByTagNameNS("*", name)];
const child = (el: Element, name: string) => [...el.children].find((c) => c.localName === name);
const words = (el: Element | undefined) => el?.textContent?.trim() ?? "";

function readXml(text: string): Shape[] {
  const doc = parseXml(text);
  const root = doc.documentElement.localName.toLowerCase();
  if (root === "gpx") return readGpx(doc);
  const shapes = readKml(doc);
  if (shapes.some((s) => !isEmpty(s))) return shapes;
  if (inside(doc, "NetworkLink").length) throw new GeoError("link");
  throw new GeoError(root === "kml" || shapes.length ? "empty" : "unknown");
}

/** KML writes colors as opacity, blue, green, red. */
const kmlColor = (value: string) => {
  const c = value.replace("#", "").match(/^[\da-f]{2}([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
  return c ? `#${c[3]}${c[2]}${c[1]}`.toLowerCase() : undefined;
};
type Style = Partial<Record<"LineStyle" | "PolyStyle" | "IconStyle", string>>;

function readKml(doc: Document): Shape[] {
  const own = (el: Element): Style => Object.fromEntries((["LineStyle", "PolyStyle", "IconStyle"] as const).flatMap((kind) => {
    const color = kmlColor(words(inside(el, kind)[0] && child(inside(el, kind)[0], "color")));
    return color ? [[kind, color]] : [];
  }));
  const styles = new Map(inside(doc, "Style").filter((s) => s.id).map((s) => [s.id, own(s)]));
  const maps = new Map(inside(doc, "StyleMap").map((m) => [m.id, words(child(inside(m, "Pair").find((p) => words(child(p, "key")) === "normal") ?? m, "styleUrl")).split("#").pop() ?? ""]));

  return inside(doc, "Placemark").map((mark) => {
    const out = shape(words(child(mark, "name")));
    const note = words(child(mark, "description"));
    if (note) out.note = note;
    const url = words(child(mark, "styleUrl")).split("#").pop() ?? "";
    const inline = child(mark, "Style");
    const style = { ...(styles.get(maps.get(url) ?? url) ?? {}), ...(inline ? own(inline) : {}) };
    const data = Object.fromEntries([...inside(mark, "Data").map((d) => [d.getAttribute("name") ?? "", words(child(d, "value"))]), ...inside(mark, "SimpleData").map((d) => [d.getAttribute("name") ?? "", words(d)])].filter(([key]) => key));
    if (Object.keys(data).length) out.data = data;
    const line = (el: Element | undefined) => kmlLine(words(el && child(el, "coordinates")));
    for (const el of inside(mark, "Point")) out.points.push(...line(el).slice(0, 1));
    for (const el of inside(mark, "LineString")) out.lines.push(line(el));
    for (const el of inside(mark, "Track")) out.lines.push(inside(el, "coord").map((c) => toPos(words(c).split(/\s+/))).filter((p) => p !== undefined));
    for (const el of inside(mark, "LinearRing")) if (!/BoundaryIs$/.test(el.parentElement?.localName ?? "")) out.lines.push(line(el));
    for (const el of inside(mark, "Polygon")) out.areas.push(["outerBoundaryIs", "innerBoundaryIs"].flatMap((side) => inside(el, side).flatMap((b) => inside(b, "LinearRing").map((r) => openRing(line(r))))));
    out.color = out.areas.length ? style.LineStyle ?? style.PolyStyle : out.lines.length ? style.LineStyle : style.IconStyle;
    return clean(out);
  });
}

const kmlLine = (text: string) => text.replace(/\s*,\s*/g, ",").split(/\s+/).map((p) => toPos(p.split(","))).filter((p) => p !== undefined);

function toPos([x, y, z]: (string | number | null | undefined)[]): Pos | undefined {
  const read = (v: string | number | null | undefined) => (v === "" || v === null || v === undefined ? NaN : Number(v));
  const [lon, lat, height] = [read(x), read(y), read(z)];
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) return undefined;
  return Number.isFinite(height) ? [lon, lat, height] : [lon, lat];
}

/** Drops lines and outlines that have too few points to be one, and heights that are zero throughout: programs write those when they have none. */
function clean(s: Shape): Shape {
  const out = { ...s, lines: s.lines.filter((l) => l.length > 1), areas: s.areas.map((a) => a.filter((r, i) => r.length > 2 || !i)).filter((a) => a[0]?.length > 2) };
  const points = allPoints(out);
  if (points.some((p) => p[2] !== undefined) && points.every((p) => !p[2])) points.forEach((p) => p.splice(2));
  return out;
}

function readGpx(doc: Document): Shape[] {
  const make = (el: Element, own: Partial<Shape>) => {
    const out = { ...shape(words(child(el, "name"))), ...own };
    const note = words(child(el, "desc")) || words(child(el, "cmt"));
    if (note) out.note = note;
    return clean(out);
  };
  const pos = (el: Element) => toPos([el.getAttribute("lon"), el.getAttribute("lat"), words(child(el, "ele"))]);
  const line = (el: Element, name: string) => inside(el, name).map(pos).filter((p) => p !== undefined);
  return [
    ...inside(doc, "trk").map((el) => make(el, { lines: inside(el, "trkseg").map((part) => line(part, "trkpt")) })),
    ...inside(doc, "rte").map((el) => make(el, { lines: [line(el, "rtept")] })),
    ...inside(doc, "wpt").map((el) => make(el, { points: [pos(el)].filter((p) => p !== undefined) })),
  ];
}

/* --------------------------------------------------------------- GeoJSON */

type Json = { type?: string; coordinates?: unknown; geometry?: Json; geometries?: Json[]; features?: Json[]; properties?: Record<string, unknown> | null; crs?: { properties?: { name?: string } } };

function readJson(text: string): Shape[] {
  let json: Json | Json[];
  try {
    json = JSON.parse(text);
  } catch {
    throw new GeoError("broken");
  }
  const root: Json = Array.isArray(json) ? { features: json } : json;
  if (!root || typeof root !== "object") throw new GeoError("unknown");
  const features = root.features ?? [root];
  const shapes = features.filter((f) => f && typeof f === "object").map((f) => {
    const { name, title, description, stroke, fill, "marker-color": marker, ...rest } = f.properties ?? {};
    const texts = Object.fromEntries(Object.entries(rest).filter(([key, v]) => v !== null && v !== undefined && !/^(stroke|fill|marker)-/.test(key)).map(([key, v]) => [key, typeof v === "object" ? JSON.stringify(v) : String(v)]));
    const key = name ?? title ? undefined : nameKey(Object.keys(texts));
    const out = shape(String(name ?? title ?? (key && texts[key]) ?? ""));
    if (key) delete texts[key];
    if (description) out.note = String(description);
    const color = [stroke, fill, marker].find((c) => typeof c === "string" && /^#[\da-f]{6}$/i.test(c));
    if (color) out.color = String(color).toLowerCase();
    if (Object.keys(texts).length) out.data = texts;
    addGeometry(out, f.geometry ?? f);
    return clean(out);
  });
  if (shapes.every(isEmpty) && !root.features && !["Feature", "FeatureCollection"].includes(root.type ?? "")) throw new GeoError("unknown");
  return checkDegrees(shapes, /3857|900913|102100/.test(root.crs?.properties?.name ?? ""));
}

function addGeometry(out: Shape, g: Json | null | undefined) {
  if (!g) return;
  type Deep = number[] & Deep[] & Deep[][];
  const c = (Array.isArray(g.coordinates) ? g.coordinates : []) as Deep;
  const line = (list: number[][]) => (Array.isArray(list) ? list : []).map((p) => toPos(p)).filter((p) => p !== undefined);
  const area = (rings: number[][][]) => (Array.isArray(rings) ? rings : []).map((r) => openRing(line(r)));
  if (g.type === "Point") out.points.push(...line([c]));
  else if (g.type === "MultiPoint") out.points.push(...line(c));
  else if (g.type === "LineString") out.lines.push(line(c));
  else if (g.type === "MultiLineString") out.lines.push(...c.map(line));
  else if (g.type === "Polygon") out.areas.push(area(c));
  else if (g.type === "MultiPolygon") out.areas.push(...c.map((rings) => area(rings as unknown as number[][][])));
  else g.geometries?.forEach((inner) => addGeometry(out, inner));
}

/* ------------------------------------------------------------------- WKT */

/** What stands inside the outermost brackets of a text, from a position on. */
function groups(text: string, start = 0, most = Infinity) {
  const out: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = start; i < text.length && out.length < most; i++) {
    if (text[i] === "(" && !depth++) from = i + 1;
    else if (text[i] === ")" && !--depth) out.push(text.slice(from, i));
  }
  return out;
}

function readWkt(text: string): Shape {
  const out = shape();
  const web = /^SRID=(3857|900913)/i.test(text);
  const line = (list: string) => list.split(",").map((p) => toPos(p.replace(/[()]/g, " ").trim().split(/\s+/))).filter((p) => p !== undefined).map((p): Pos => (web ? [...fromWeb(p[0], p[1]), ...p.slice(2)] as Pos : p));
  const rings = (body: string) => groups(body).map(line);
  for (const { 0: found, 1: multi, 2: kind, index } of text.matchAll(/(MULTI)?(POINT|LINESTRING|POLYGON)\s*(?:ZM|Z|M)?\s*(?=\()/gi)) {
    const [body = ""] = groups(text, index + found.length, 1);
    const what = kind.toUpperCase();
    if (what === "POINT") out.points.push(...line(body));
    else if (what === "LINESTRING") out.lines.push(...(multi ? rings(body) : [line(body)]));
    else out.areas.push(...(multi ? groups(body).map(rings) : [rings(body)]).map((area) => area.map(openRing)));
  }
  if (isEmpty(out)) throw new GeoError("broken");
  return clean(out);
}

/* ------------------------------------------------- Tables and coordinates */

/** Splits a table into cells. Quotes may surround a cell that holds the separator or a line break. */
function cells(text: string, separator: string) {
  const rows: string[][] = [[""]];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const row = rows[rows.length - 1];
    if (c === '"' && (quoted || !row[row.length - 1].trim())) {
      if (quoted && text[i + 1] === '"') row[row.length - 1] += text[++i];
      else quoted = !quoted;
    } else if (quoted) row[row.length - 1] += c;
    else if (c === separator) row.push("");
    else if (c === "\n" || c === "\r") { if (row.length > 1 || row[0]) rows.push([""]); }
    else row[row.length - 1] += c;
  }
  return rows.map((row) => row.map((cell) => cell.trim())).filter((row) => row.some(Boolean));
}

const latKey = /^(gps_?)?(lat|latitude|latitud|latitudine|breite|breitengrad|szeroko[sś][cć].*|y|ycoord|y_coord)(\s*[([].*)?$/i;
const lonKey = /^(gps_?)?(lon|lng|long|longitude|longitud|longitudine|l[äa]nge|l[äa]ngengrad|d[lł]ugo[sś][cć].*|x|xcoord|x_coord)(\s*[([].*)?$/i;
const heightKey = /^(ele|elev|elevation|alt|altitude|altitud|altitudine|height|h[öo]he|quota|cota|wysoko[sś][cć]|z)(\s*[([].*)?$/i;
const wktKey = /^(wkt|geom|geometry|the_geom|shape_wkt)$/i;

/** One coordinate: 45.5, 45,5 or 45°30'15.2"N. */
function degrees(text: string): number {
  const t = text.trim().replace(/[′’]/g, "'").replace(/[″”]|''/g, '"');
  if (/^[-+]?\d+([.,]\d+)?°?$/.test(t)) return Number(t.replace(",", ".").replace("°", ""));
  const m = t.match(/^([NSEWO])?\s*([-+]?\d+(?:[.,]\d+)?)\s*[°º d:]\s*(?:(\d+(?:[.,]\d+)?)\s*[':]?\s*)?(?:(\d+(?:[.,]\d+)?)\s*"?\s*)?([NSEWO])?$/i) ?? t.match(/^([NSEW])?\s*([-+]?\d+(?:[.,]\d+)?)()()\s*([NSEW])?$/i);
  if (!m) return NaN;
  const [whole, minutes, seconds] = [m[2], m[3], m[4]].map((v) => Number((v ?? "0").replace(",", ".")));
  const value = Math.abs(whole) + minutes / 60 + seconds / 3600;
  return m[2].startsWith("-") || /[SWO]/i.test(m[1] ?? m[5] ?? "") ? -value : value;
}

/** Takes back the mark that keeps a spreadsheet from running a cell as a formula (see write.ts). */
const plain = (cell: string) => cell.replace(/^'(?=[=+\-@])/, "");

function readTable(text: string, lonFirst: boolean): Shape[] {
  const head = text.split(/[\r\n]/, 1)[0];
  const separator = ["\t", ";", ",", "|"].find((s) => head.split(s).length > 1 && cells(head, s)[0].some((c) => latKey.test(c) || wktKey.test(c)));
  if (!separator) return [readList(text, lonFirst)];
  const [keys, ...rows] = cells(text, separator);
  const at = (test: RegExp) => keys.findIndex((k) => test.test(k));
  const [lat, lon, height, wkt] = [at(latKey), at(lonKey), at(heightKey), at(wktKey)];
  const known = ["name", "description", "type", "shape", "part", "ring", "point"];
  // A table made by this site: each row is one point of a numbered shape.
  const ours = ["type", "shape", "part", "ring", "point"].every((k) => keys.includes(k));
  const title = nameKey(keys);
  const col = (row: string[], key: string) => plain(row[keys.indexOf(key)] ?? "");
  const rest = (row: string[]) => Object.fromEntries(keys.flatMap((k, i) => (!k || [lat, lon, height, wkt].includes(i) || k === title || !row[i] || (ours && known.includes(k)) ? [] : [[k, plain(row[i])]])));
  const make = (row: string[]) => {
    const out = shape(title ? plain(row[keys.indexOf(title)] ?? "") : "");
    const data = rest(row);
    if (ours && col(row, "description")) out.note = col(row, "description");
    if (Object.keys(data).length) out.data = data;
    return out;
  };
  if (wkt >= 0 && lat < 0) return rows.filter((r) => r[wkt]).map((row) => ({ ...readWkt(row[wkt]), ...(({ name, data }) => ({ name, data }))(make(row)) }));
  if (lon < 0) throw new GeoError("unknown");
  const pos = (row: string[]) => toPos([degrees(row[lon] ?? ""), degrees(row[lat] ?? ""), height < 0 ? "" : (row[height] ?? "").replace(",", ".")]);
  // The export of the SurfacePro app: the corners of each area, then a summary with the name.
  if (keys[0] === "Polygon" && keys[1] === "Point") {
    const name = rows.find((row) => row[0] === "Name")?.[1] ?? "";
    const rings = new Map<string, Pos[]>();
    for (const row of rows) {
      const p = pos(row);
      if (p) rings.set(row[0], [...(rings.get(row[0]) ?? []), p]);
    }
    return [clean({ ...shape(name), areas: [...rings.values()].map((ring) => [openRing(ring)]) })];
  }
  if (!ours) return rows.flatMap((row) => {
    const p = pos(row);
    return p ? [{ ...make(row), points: [p] }] : [];
  });
  const shapes = new Map<string, Shape>();
  for (const row of rows) {
    const p = pos(row);
    if (!p) continue;
    const id = col(row, "shape");
    const out = shapes.get(id) ?? make(row);
    shapes.set(id, out);
    const [part, ring] = [Number(col(row, "part")) - 1 || 0, Number(col(row, "ring")) - 1 || 0];
    if (col(row, "type") === "point") out.points.push(p);
    else if (col(row, "type") === "line") (out.lines[part] ??= []).push(p);
    else ((out.areas[part] ??= [])[ring] ??= []).push(p);
  }
  return [...shapes.values()].map(clean);
}

/** Coordinates as people copy them: two on each line, latitude first as in Google Maps. */
function readList(text: string, lonFirst: boolean): Shape {
  const out = shape();
  for (const row of text.split(/[\r\n]+/).map((l) => l.trim().replace(/^[([]|[)\]],?$/g, "")).filter(Boolean)) {
    // A comma separates two numbers unless something else already does: "44,42; 26,10".
    const other = row.split(/[;\t|]/).map((c) => c.trim()).filter(Boolean);
    const parts = other.length > 1 ? other
      : /^[-+]?\d+,\d+\s+[-+]?\d+,\d+$/.test(row) ? row.split(/\s+/)
      : row.includes(",") && !/^\S+,\S+\s+\S+,\S+/.test(row) ? row.split(",").map((c) => c.trim())
      : row.match(/[NSEW]?\s*[-+]?\d[\d.°º'"′″’”\s]*[NSEW]/gi) ?? row.split(/[,\s]+/);
    const numbers = parts.map(degrees);
    if (parts.length < 2 || !Number.isFinite(numbers[0]) || !Number.isFinite(numbers[1])) {
      // A heading or a remark may stand above the numbers, but not between them.
      if (out.points.length) throw new GeoError("unknown");
      continue;
    }
    const flip = lonFirst || /[EWO]\s*$/i.test(parts[0]);
    const [lat, lon] = flip ? [numbers[1], numbers[0]] : numbers;
    const p = toPos([lon, lat, Number.isFinite(numbers[2]) ? numbers[2] : ""]);
    if (p) out.points.push(p);
  }
  if (!out.points.length) throw new GeoError("unknown");
  // A first number beyond 90 cannot be a latitude.
  if (!lonFirst && out.points.some((p) => Math.abs(p[1]) > 90) && out.points.every((p) => Math.abs(p[0]) <= 90)) out.points = out.points.map(([lon, lat, h]): Pos => (h === undefined ? [lat, lon] : [lat, lon, h]));
  return clean(out);
}
