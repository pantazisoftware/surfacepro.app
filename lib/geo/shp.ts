import { fromWeb, readPrj } from "./projection";
import { contains, GeoError, openRing, shape, turn, type Pos, type Shape } from "./shapes";
import { join, type Bytes } from "./zip";

const viewOf = (bytes: Bytes) => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

/* ------------------------------------------------------------------ Read */

export type ShpFiles = { shp: Bytes; dbf?: Bytes; prj?: string; cpg?: string };

/** A shapefile keeps the shapes in .shp, their attributes in .dbf and the kind of coordinates in .prj. */
export function readShp({ shp, dbf, prj, cpg }: ShpFiles): Shape[] {
  const view = viewOf(shp);
  const rows = dbf ? readDbf(dbf, cpg) : [];
  const shapes: Shape[] = [];
  for (let at = 100, row = 0; at + 12 <= shp.length; row++) {
    const length = view.getInt32(at + 4) * 2;
    const body = at + 8;
    at = body + length;
    if (length < 4 || at > shp.length) throw new GeoError("broken");
    const type = view.getInt32(body, true);
    const out = shape();
    const point = (from: number, i: number): Pos => [view.getFloat64(from + i * 16, true), view.getFloat64(from + i * 16 + 8, true)];
    if (type % 10 === 1) {
      const [x, y] = point(body + 4, 0);
      out.points.push(type === 11 ? [x, y, view.getFloat64(body + 20, true)] : [x, y]);
    } else if ([3, 5, 8].includes(type % 10)) {
      const single = type % 10 === 8;
      const parts = single ? 0 : view.getInt32(body + 36, true);
      const count = view.getInt32(body + (single ? 36 : 40), true);
      const first = body + (single ? 40 : 44 + parts * 4);
      const heights = first + count * 16 + 16;
      const all = Array.from({ length: count }, (_, i): Pos => (type > 10 && type < 20 ? [point(first, i)[0], point(first, i)[1], view.getFloat64(heights + i * 8, true)] : point(first, i)));
      const starts = Array.from({ length: parts }, (_, i) => view.getInt32(body + 44 + i * 4, true));
      const lines = starts.map((start, i) => all.slice(start, starts[i + 1] ?? count));
      if (single) out.points = all;
      else if (type % 10 === 3) out.lines = lines;
      else out.areas = withHoles(lines.map(openRing).filter((ring) => ring.length > 2));
    }
    const data = rows[row];
    if (data) {
      const name = nameKey(Object.keys(data));
      if (name) {
        out.name = data[name];
        delete data[name];
      }
      // How this site writes the note of a shape (see writeShp).
      if (data.NOTE) out.note = data.NOTE;
      delete data.NOTE;
      if (Object.keys(data).length) out.data = data;
    }
    shapes.push(out);
  }
  const convert = prj ? readPrj(prj) : undefined;
  const move = ([x, y, z]: Pos): Pos => {
    const [lon, lat] = convert ? convert(x, y) : [x, y];
    return z === undefined ? [lon, lat] : [lon, lat, z];
  };
  return convert ? shapes.map((s) => ({ ...s, points: s.points.map(move), lines: s.lines.map((l) => l.map(move)), areas: s.areas.map((a) => a.map((r) => r.map(move))) })) : shapes;
}

/** The column that holds the name, in the languages of this site. */
export const nameKey = (keys: string[]) => keys.find((k) => /^(name|title|nombre|nome|nom|nazwa|nume|denumire|bezeichnung)$/i.test(k)) ?? keys.find((k) => /^(label|name_?\d?|.*_name|naam)$/i.test(k));

/** Outlines run clockwise and holes the other way round. Each hole belongs to the outline around it. */
function withHoles(rings: Pos[][]) {
  const areas = rings.filter((r) => turn(r) <= 0).map((r) => [r]);
  // Some programs ignore the rule. Then every ring is an outline.
  if (!areas.length) return rings.map((r) => [r]);
  for (const hole of rings.filter((r) => turn(r) > 0)) (areas.find(([outline]) => contains(outline as number[][], hole[0][0], hole[0][1])) ?? areas[areas.length - 1]).push(hole);
  return areas;
}

function readDbf(dbf: Bytes, cpg = ""): Record<string, string>[] {
  const view = viewOf(dbf);
  const [count, head, size] = [view.getUint32(4, true), view.getUint16(8, true), view.getUint16(10, true)];
  const text = decoder(cpg);
  const fields: { name: string; length: number; at: number }[] = [];
  let at = 1;
  for (let i = 32; i + 32 <= head && dbf[i] !== 13; i += 32) {
    const end = dbf.subarray(i, i + 11).indexOf(0);
    fields.push({ name: text(dbf.subarray(i, i + (end < 0 ? 11 : end))), length: dbf[i + 16], at });
    at += dbf[i + 16];
  }
  return Array.from({ length: Math.min(count, Math.floor((dbf.length - head) / size)) }, (_, row) => {
    const start = head + row * size;
    return Object.fromEntries(fields.map((f) => [f.name, text(dbf.subarray(start + f.at, start + f.at + f.length)).replace(/\0/g, "").trim()]));
  });
}

function decoder(cpg: string) {
  const page = cpg.trim().match(/(\d{3,5}|utf-?8)/i)?.[1] ?? "";
  const label = /^(65001|utf)/i.test(page) ? "utf-8" : /^(125\d)$/.test(page) ? `windows-${page}` : /^8859(\d+)$/.test(page) ? `iso-8859-${page.slice(4)}` : "";
  const [strict, old] = [new TextDecoder("utf-8", { fatal: true }), new TextDecoder(label && label !== "utf-8" ? label : "windows-1252")];
  return (bytes: Uint8Array) => {
    if (label && label !== "utf-8") return old.decode(bytes);
    try {
      return strict.decode(bytes);
    } catch {
      return old.decode(bytes);
    }
  };
}

/** Without a .prj file, coordinates beyond the range of degrees can only be guessed at, so they are refused. */
export function checkDegrees(shapes: Shape[], web = false): Shape[] {
  const fine = ([x, y]: Pos) => Math.abs(x) <= 360 && Math.abs(y) <= 90;
  const every = (test: (p: Pos) => boolean) => shapes.every((s) => s.points.every(test) && s.lines.every((l) => l.every(test)) && s.areas.every((a) => a.every((r) => r.every(test))));
  if (!web && every(fine)) return shapes;
  if (!web) throw new GeoError("grid");
  const move = ([x, y, z]: Pos): Pos => (z === undefined ? fromWeb(x, y) : [...fromWeb(x, y), z]);
  return shapes.map((s) => ({ ...s, points: s.points.map(move), lines: s.lines.map((l) => l.map(move)), areas: s.areas.map((a) => a.map((r) => r.map(move))) }));
}

/* ----------------------------------------------------------------- Write */

const WGS84 = 'GEOGCS["GCS_WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PRIMEM["Greenwich",0.0],UNIT["Degree",0.0174532925199433]]';
const text = (s: string) => new TextEncoder().encode(s) as Bytes;
type Kind = "points" | "lines" | "areas";

/** A shapefile holds one kind of shape, so a mixed file becomes up to three of them. */
export function writeShp(shapes: Shape[], name: string): [string, Bytes][] {
  const kinds = (["points", "lines", "areas"] as Kind[]).filter((kind) => shapes.some((s) => s[kind].length));
  return kinds.flatMap((kind) => {
    const base = kinds.length > 1 ? `${name}-${kind}` : name;
    const records = shapes.filter((s) => s[kind].length).flatMap((s) => (kind === "points" ? s.points.map((p) => ({ s, rings: [[p]] })) : [{ s, rings: kind === "lines" ? s.lines : s.areas.flatMap((a) => a.map((ring, i) => { const cw = turn(ring) <= 0; const r = cw === !i ? ring : [...ring].reverse(); return [...r, r[0]]; })) }]));
    const high = records.every(({ rings }) => rings.every((r) => r.every((p) => p[2] !== undefined)));
    const { shp, shx } = writeShapes(records.map((r) => r.rings), { points: 1, lines: 3, areas: 5 }[kind] + (high ? 10 : 0));
    return [[`${base}.shp`, shp], [`${base}.shx`, shx], [`${base}.dbf`, writeDbf(records.map((r) => r.s))], [`${base}.prj`, text(WGS84)], [`${base}.cpg`, text("UTF-8")]] as [string, Bytes][];
  });
}

function writeShapes(records: Pos[][][], type: number) {
  const high = type > 10;
  const single = type % 10 === 1;
  const range = (all: Pos[], i: 0 | 1 | 2) => all.reduce<[number, number]>(([lo, hi], p) => [Math.min(lo, p[i] ?? 0), Math.max(hi, p[i] ?? 0)], [Infinity, -Infinity]);
  const bodies = records.map((rings) => {
    const all = rings.flat();
    const view = new DataView(new ArrayBuffer(single ? (high ? 36 : 20) : 44 + rings.length * 4 + all.length * 16 + (high ? 16 + all.length * 8 : 0)));
    view.setInt32(0, type, true);
    if (single) {
      all[0].slice(0, high ? 3 : 2).forEach((v, i) => view.setFloat64(4 + i * 8, v ?? 0, true));
      return new Uint8Array(view.buffer);
    }
    const [[x0, x1], [y0, y1]] = [range(all, 0), range(all, 1)];
    [x0, y0, x1, y1].forEach((v, i) => view.setFloat64(4 + i * 8, v, true));
    view.setInt32(36, rings.length, true);
    view.setInt32(40, all.length, true);
    let start = 0;
    rings.forEach((ring, i) => {
      view.setInt32(44 + i * 4, start, true);
      start += ring.length;
    });
    const first = 44 + rings.length * 4;
    all.forEach(([x, y], i) => {
      view.setFloat64(first + i * 16, x, true);
      view.setFloat64(first + i * 16 + 8, y, true);
    });
    if (high) {
      const at = first + all.length * 16;
      range(all, 2).forEach((v, i) => view.setFloat64(at + i * 8, v, true));
      all.forEach((p, i) => view.setFloat64(at + 16 + i * 8, p[2] ?? 0, true));
    }
    return new Uint8Array(view.buffer);
  });
  const every = records.flat(2);
  const head = (bytes: number) => {
    const view = new DataView(new ArrayBuffer(100));
    view.setInt32(0, 9994);
    view.setInt32(24, bytes / 2);
    view.setInt32(28, 1000, true);
    view.setInt32(32, type, true);
    const [[x0, x1], [y0, y1], z] = [range(every, 0), range(every, 1), range(every, 2)];
    [x0, y0, x1, y1, ...(high ? z : [0, 0])].forEach((v, i) => view.setFloat64(36 + i * 8, v, true));
    return new Uint8Array(view.buffer);
  };
  const pair = (a: number, b: number) => {
    const view = new DataView(new ArrayBuffer(8));
    view.setInt32(0, a);
    view.setInt32(4, b);
    return new Uint8Array(view.buffer);
  };
  let offset = 50;
  const index = bodies.map((body) => {
    const entry = pair(offset, body.length / 2);
    offset += 4 + body.length / 2;
    return entry;
  });
  return { shp: join([head(offset * 2), ...bodies.flatMap((body, i) => [pair(i + 1, body.length / 2), body])]), shx: join([head(100 + index.length * 8), ...index]) };
}

/** Attribute names may have ten letters and values 254 bytes. */
function writeDbf(shapes: Shape[]): Bytes {
  const keys = [...new Set(shapes.flatMap((s) => Object.keys(s.data ?? {})))].slice(0, 200);
  const taken = new Set<string>();
  const short = (key: string) => {
    const base = key.normalize("NFD").replace(/[^\w]+/g, "_").toUpperCase().slice(0, 10) || "FIELD";
    let name = base;
    for (let i = 1; taken.has(name); i++) name = `${base.slice(0, 10 - `_${i}`.length)}_${i}`;
    taken.add(name);
    return name;
  };
  const cut = (value: string) => {
    let bytes = text(value);
    if (bytes.length > 254) {
      let end = 254;
      while ((bytes[end] & 0xc0) === 0x80) end--;
      bytes = bytes.slice(0, end);
    }
    return bytes;
  };
  const noted = shapes.some((s) => s.note);
  const fields = [{ name: short("NAME"), get: (s: Shape) => s.name }, ...(noted ? [{ name: short("NOTE"), get: (s: Shape) => s.note ?? "" }] : []), ...keys.map((key) => ({ name: short(key), get: (s: Shape) => s.data?.[key] ?? "" }))]
    .map((f) => { const values = shapes.map((s) => cut(f.get(s))); return { ...f, values, length: Math.max(1, ...values.map((v) => v.length)) }; });
  const size = 1 + fields.reduce((n, f) => n + f.length, 0);
  const headSize = 33 + fields.length * 32;
  const out = new Uint8Array(headSize + size * shapes.length + 1).fill(32);
  const view = new DataView(out.buffer);
  const now = new Date();
  out.fill(0, 0, headSize);
  out.set([3, now.getFullYear() - 1900, now.getMonth() + 1, now.getDate()]);
  view.setUint32(4, shapes.length, true);
  view.setUint16(8, headSize, true);
  view.setUint16(10, size, true);
  fields.forEach((f, i) => {
    out.set(text(f.name), 32 + i * 32);
    out[32 + i * 32 + 11] = 67;
    out[32 + i * 32 + 16] = f.length;
  });
  out[headSize - 1] = 13;
  shapes.forEach((_, row) => {
    let at = headSize + row * size + 1;
    for (const f of fields) {
      out.set(f.values[row], at);
      at += f.length;
    }
  });
  out[out.length - 1] = 26;
  return out;
}
