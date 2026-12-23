import { GeoError } from "./shapes";

export type Bytes = Uint8Array<ArrayBuffer>;

/** More than this is not a map file a browser tab should unpack. */
const MOST = 400e6;
const through = async (bytes: Bytes, stream: CompressionStream | DecompressionStream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

/** The files in a ZIP archive (KMZ files are ZIP archives) whose names are wanted. */
export async function unzip(bytes: Bytes, wanted: (name: string) => boolean): Promise<Map<string, Bytes>> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = bytes.length - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new GeoError("broken");
  const files = new Map<string, Bytes>();
  let at = view.getUint32(end + 16, true);
  let total = 0;
  for (let i = view.getUint16(end + 10, true); i > 0; i--) {
    if (view.getUint32(at, true) !== 0x02014b50) throw new GeoError("broken");
    const [packed, size, nameLength, extra, comment, start] = [view.getUint32(at + 20, true), view.getUint32(at + 24, true), view.getUint16(at + 28, true), view.getUint16(at + 30, true), view.getUint16(at + 32, true), view.getUint32(at + 42, true)];
    const method = view.getUint16(at + 10, true);
    const locked = view.getUint16(at + 8, true) & 1;
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength));
    at += 46 + nameLength + extra + comment;
    if (name.endsWith("/") || name.includes("__MACOSX") || !wanted(name)) continue;
    total += size;
    if (total > MOST) throw new GeoError("big");
    if (locked || (method !== 0 && method !== 8)) throw new GeoError("broken");
    const from = start + 30 + view.getUint16(start + 26, true) + view.getUint16(start + 28, true);
    const data = bytes.slice(from, from + packed);
    files.set(name, method ? await through(data, new DecompressionStream("deflate-raw")).catch(() => { throw new GeoError("broken"); }) : data);
  }
  return files;
}

const table = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
const crc32 = (bytes: Bytes) => ~bytes.reduce((c, b) => table[(c ^ b) & 255] ^ (c >>> 8), ~0) >>> 0;

/** A ZIP archive with these files in it. */
export async function zip(files: [name: string, bytes: Bytes][]): Promise<Bytes> {
  const parts: Bytes[] = [];
  const index: Bytes[] = [];
  let offset = 0;
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const [name, bytes] of files) {
    const label = new TextEncoder().encode(name) as Bytes;
    const packed = await through(bytes, new CompressionStream("deflate-raw"));
    // The same fields stand before each file and again in the list at the end.
    const fields = (signature: number, head: number) => {
      const out = new DataView(new ArrayBuffer(head));
      const at = head === 46 ? 6 : 4;
      out.setUint32(0, signature, true);
      if (head === 46) out.setUint16(4, 20, true);
      [20, 0x0800, 8, time, date].forEach((v, i) => out.setUint16(at + i * 2, v, true));
      [crc32(bytes), packed.length, bytes.length].forEach((v, i) => out.setUint32(at + 10 + i * 4, v, true));
      out.setUint16(at + 22, label.length, true);
      if (head === 46) out.setUint32(42, offset, true);
      return new Uint8Array(out.buffer);
    };
    index.push(fields(0x02014b50, 46), label);
    parts.push(fields(0x04034b50, 30), label, packed);
    offset += 30 + label.length + packed.length;
  }
  const size = index.reduce((n, p) => n + p.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, size, true);
  end.setUint32(16, offset, true);
  return join([...parts, ...index, new Uint8Array(end.buffer)]);
}

export function join(parts: Bytes[]): Bytes {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}
