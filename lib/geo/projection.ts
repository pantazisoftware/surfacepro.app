import { A, F } from "./measure";
import { GeoError, type Pos } from "./shapes";

const RAD = Math.PI / 180;

type Ellipsoid = { a: number; f: number };
type Mercator = Ellipsoid & { lon0: number; lat0: number; k0: number; fe: number; fn: number };
const wgs84: Ellipsoid = { a: A, f: F };

/** The series of Krüger for the transverse Mercator projection, good to well under a millimeter within a zone. */
function series(f: number) {
  const n = f / (2 - f);
  const [n2, n3, n4] = [n * n, n ** 3, n ** 4];
  return {
    radius: (1 / (1 + n)) * (1 + n2 / 4 + n4 / 64),
    to: [n / 2 - (2 * n2) / 3 + (5 * n3) / 16 + (41 * n4) / 180, (13 * n2) / 48 - (3 * n3) / 5 + (557 * n4) / 1440, (61 * n3) / 240 - (103 * n4) / 140, (49561 * n4) / 161280],
    from: [n / 2 - (2 * n2) / 3 + (37 * n3) / 96 - n4 / 360, n2 / 48 + n3 / 15 - (437 * n4) / 1440, (17 * n3) / 480 - (37 * n4) / 840, (4397 * n4) / 161280],
  };
}
const conformal = (lat: number, e: number) => Math.sinh(Math.atanh(Math.sin(lat)) - e * Math.atanh(e * Math.sin(lat)));

function forward({ a, f, lon0, k0, fe }: Mercator, lon: number, lat: number): [number, number] {
  const { radius, to } = series(f);
  const t = conformal(lat * RAD, Math.sqrt(f * (2 - f)));
  const dl = (lon - lon0) * RAD;
  const xi = Math.atan2(t, Math.cos(dl));
  const eta = Math.asinh(Math.sin(dl) / Math.hypot(t, Math.cos(dl)));
  const y = xi + to.reduce((sum, c, i) => sum + c * Math.sin(2 * (i + 1) * xi) * Math.cosh(2 * (i + 1) * eta), 0);
  const x = eta + to.reduce((sum, c, i) => sum + c * Math.cos(2 * (i + 1) * xi) * Math.sinh(2 * (i + 1) * eta), 0);
  return [fe + k0 * a * radius * x, k0 * a * radius * y];
}
const toMercator = (m: Mercator, lon: number, lat: number): [number, number] => {
  const [x, y] = forward(m, lon, lat);
  return [x, m.fn + y - forward(m, m.lon0, m.lat0)[1]];
};

function fromMercator(m: Mercator, x: number, y: number): [number, number] {
  const { radius, from } = series(m.f);
  const k = m.k0 * m.a * radius;
  const [xi, eta] = [(y - m.fn + forward(m, m.lon0, m.lat0)[1]) / k, (x - m.fe) / k];
  const xi0 = xi - from.reduce((sum, c, i) => sum + c * Math.sin(2 * (i + 1) * xi) * Math.cosh(2 * (i + 1) * eta), 0);
  const eta0 = eta - from.reduce((sum, c, i) => sum + c * Math.cos(2 * (i + 1) * xi) * Math.sinh(2 * (i + 1) * eta), 0);
  const chi = Math.asin(Math.sin(xi0) / Math.cosh(eta0));
  return [m.lon0 + Math.atan2(Math.sinh(eta0), Math.cos(xi0)) / RAD, geodetic(Math.asinh(Math.tan(chi)), Math.sqrt(m.f * (2 - m.f))) / RAD];
}

/** Back from the conformal latitude, given as its isometric value, to the one on maps. */
function geodetic(psi: number, e: number) {
  let lat = Math.atan(Math.sinh(psi));
  for (let i = 0; i < 12; i++) lat = Math.asin(Math.tanh(psi + e * Math.atanh(e * Math.sin(lat))));
  return lat;
}

const utm = (zone: number, south: boolean): Mercator => ({ ...wgs84, lon0: zone * 6 - 183, lat0: 0, k0: 0.9996, fe: 500000, fn: south ? 10000000 : 0 });
export const utmZone = ([lon, lat]: Pos) => ({ zone: Math.min(60, Math.max(1, Math.floor((lon + 180) / 6) + 1)), south: lat < 0 });
/** Meters east and north in a UTM zone. */
export function toUtm({ zone, south }: ReturnType<typeof utmZone>) {
  const m = utm(zone, south);
  return ([lon, lat]: Pos) => toMercator(m, lon, lat);
}

/** Web map meters to degrees. */
export const fromWeb = (x: number, y: number): [number, number] => [x / A / RAD, Math.atan(Math.sinh(y / A)) / RAD];

type Convert = (x: number, y: number) => [number, number];

/** Datums that agree with GPS to within about two meters. Others would shift a boundary by up to hundreds of meters, so they are refused. */
const likeGps = /WGS[_ ]?(19)?84|World_Geodetic_System_1984|ETRS|European_Terrestrial|Reseau_Geodesique_Francais|Sistema_de_Referencia_Geocentrico|ETRF|SIRGAS|NAD_?(19)?83|North_American(_Datum)?_1983|GDA|Geocentric_Datum_of_Australia|RGF_?(19)?93|NZGD_?2000|New_Zealand_Geodetic_Datum_2000|JGD|Japanese_Geodetic_Datum|KGD|CGCS|China_2000|POSGAR|MAGNA|Hartebeesthoek/i;

/** How to turn the coordinates of a shapefile into degrees, read from its .prj file. */
export function readPrj(prj: string): Convert {
  const same: Convert = (x, y) => [x, y];
  if (/Mercator_Auxiliary|Popular_Visualisation|Pseudo.?Mercator|3857|900913/i.test(prj)) return fromWeb;
  const datum = prj.match(/DATUM\s*\[\s*"([^"]+)"/i)?.[1] ?? "";
  if (!likeGps.test(datum)) throw new GeoError("grid");
  if (!/PROJCS/i.test(prj)) return same;
  const [, a, inverse] = prj.match(/SPHEROID\s*\[\s*"[^"]*"\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i) ?? [];
  const ellipsoid = { a: Number(a) || A, f: 1 / (Number(inverse) || 1 / F) };
  const value = (...names: string[]) => {
    for (const name of names) {
      const found = prj.match(new RegExp(`PARAMETER\\s*\\[\\s*"${name}"\\s*,\\s*([-\\d.eE+]+)`, "i"));
      if (found) return Number(found[1]);
    }
  };
  // The last unit in the text is the one of the grid. US feet are common.
  const unit = Number([...prj.matchAll(/UNIT\s*\[\s*"[^"]*"\s*,\s*([-\d.eE+]+)/gi)].pop()?.[1] ?? 1);
  const fe = (value("False_Easting") ?? 0) * unit;
  const fn = (value("False_Northing") ?? 0) * unit;
  const lon0 = value("Central_Meridian", "Longitude_Of_Center", "Longitude_Of_Origin") ?? 0;
  const lat0 = value("Latitude_Of_Origin", "Latitude_Of_Center") ?? 0;
  const k0 = value("Scale_Factor") ?? 1;
  const kind = prj.match(/PROJECTION\s*\[\s*"([^"]+)"/i)?.[1] ?? "";
  if (/Transverse_Mercator|Gauss_Kruger/i.test(kind)) {
    const m = { ...ellipsoid, lon0, lat0, k0, fe, fn };
    return (x, y) => fromMercator(m, x * unit, y * unit);
  }
  if (/Lambert_Conformal_Conic/i.test(kind)) return conic({ ...ellipsoid, lon0, lat0, k0, fe, fn, lat1: value("Standard_Parallel_1") ?? lat0, lat2: value("Standard_Parallel_2") ?? value("Standard_Parallel_1") ?? lat0 }, unit);
  throw new GeoError("grid");
}

/** Lambert conformal conic: Lambert-93 in France and many US state grids. */
function conic({ a, f, lon0, lat0, lat1, lat2, k0, fe, fn }: Mercator & { lat1: number; lat2: number }, unit: number): Convert {
  const e = Math.sqrt(f * (2 - f));
  const m = (lat: number) => Math.cos(lat * RAD) / Math.sqrt(1 - (e * Math.sin(lat * RAD)) ** 2);
  const t = (lat: number) => Math.exp(-Math.asinh(conformal(lat * RAD, e)));
  const n = Math.abs(lat1 - lat2) < 1e-9 ? Math.sin(lat1 * RAD) : Math.log(m(lat1) / m(lat2)) / Math.log(t(lat1) / t(lat2));
  const scale = (a * k0 * m(lat1)) / (n * t(lat1) ** n);
  const origin = scale * t(lat0) ** n;
  return (x, y) => {
    const [dx, dy] = [x * unit - fe, origin - (y * unit - fn)];
    const r = Math.sign(n) * Math.hypot(dx, dy);
    const angle = Math.atan2(Math.sign(n) * dx, Math.sign(n) * dy);
    return [lon0 + angle / n / RAD, geodetic(-Math.log((r / scale) ** (1 / n)), e) / RAD];
  };
}
