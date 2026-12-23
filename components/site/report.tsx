"use client";

import { useEffect, useRef } from "react";
import { useUi } from "@/lib/i18n/client";
import { reports, type Report as Sample } from "@/lib/reports";
import { roofLines } from "@/lib/roof";
import { M_PER_FT, num, useMetric } from "@/lib/units";

type Spot = [number, number];

/** The app prints on A4, in points, with these margins. Everything below is placed the way its PDF is. */
const PAGE = { w: 595, h: 842, edge: 40 };
const INNER = PAGE.w - PAGE.edge * 2;

const lengthText = (m: number, metric: boolean) => (metric ? `${num(m, 2)} m` : `${num(m / M_PER_FT, 2)} ft`);
const join = (shape: Spot[]) => shape.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
const sidesOf = (corners: Spot[], scale: number) => corners.map(([x, y], i) => {
  const [nx, ny] = corners[(i + 1) % corners.length];
  return Math.hypot(nx - x, ny - y) * scale;
});
const signed = (corners: Spot[]) => corners.reduce((sum, [x, y], i) => {
  const [nx, ny] = corners[(i + 1) % corners.length];
  return sum + x * ny - nx * y;
}, 0) / 2;

type PlanProps = { sample: Sample; y: number; height: number; metric: boolean };

/** Puts all shapes at one scale in the middle of a panel, `side` points from its left and right edge at least and `down` points lower. */
function fitTo(sample: Sample, y: number, height: number, side: number, down = 0) {
  const all = sample.shapes.flatMap(({ corners }) => corners);
  const [xs, ys] = [all.map(([x]) => x), all.map(([, v]) => v)];
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const k = Math.min((INNER - side * 2) / (right - left), (height - 76) / (bottom - top));
  return ([px, py]: Spot): Spot => [PAGE.w / 2 + (px - (left + right) / 2) * k, y + height / 2 + down + (py - (top + bottom) / 2) * k];
}

/** Along a line, never upside down. */
export const turnOf = ([x, y]: Spot, [nx, ny]: Spot) => {
  const turn = (Math.atan2(ny - y, nx - x) * 180) / Math.PI;
  return turn > 90 || turn <= -90 ? turn + 180 : turn;
};

/** Finds a place for one length after the other along their lines: in the middle, or a little off it where one is in the way. */
function placer(gap: number, reach = 0.4) {
  const taken: Spot[] = [];
  return ([x, y]: Spot, [nx, ny]: Spot, wide: number): Spot => {
    const [dx, dy] = [nx - x, ny - y];
    const long = Math.hypot(dx, dy);
    const covers = (t: number) => [-reach, -reach / 2, 0, reach / 2, reach].map((k): Spot => [x + dx * t + (dx / long) * wide * k, y + dy * t + (dy / long) * wide * k]);
    const t = [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74].find((t) => covers(t).every(([u, v]) => taken.every(([p, q]) => Math.hypot(u - p, v - q) > gap))) ?? 0.5;
    taken.push(...covers(t));
    return [x + dx * t, y + dy * t];
  };
}

/** The gray panel with a compass. */
function Panel({ y, height, children }: { y: number; height: number; children: React.ReactNode }) {
  return (
    <g>
      <rect x={PAGE.edge} y={y} width={INNER} height={height} rx="8" fill="#f7f7f7" />
      {children}
      <g transform={`translate(${PAGE.w - PAGE.edge - 28} ${y + 30})`}>
        <circle r="16" fill="#fff" stroke="#999" strokeWidth="0.8" />
        <path d="M0-12 3 0H-3Z" fill="#ff3b30" />
        <path d="M0 12 3 0H-3Z" fill="#b3b3b3" />
        <text y="-18.5" fontSize="8" fontWeight="700" fill="#ff3b30" textAnchor="middle">N</text>
      </g>
    </g>
  );
}

/** Numbered corners and a length along every side. */
function Drawing({ sample, y, height, metric }: PlanProps) {
  const put = fitTo(sample, y, height, 38);
  const place = placer(12, 0.5);
  return (
    <Panel y={y} height={height}>
      {sample.shapes.map(({ color, corners }) => {
        const shape = corners.map(put);
        const inward = signed(corners) > 0 ? 1 : -1;
        const lengths = sidesOf(corners, sample.scale);
        return (
          <g key={color} fill={color}>
            <polygon points={join(shape)} fillOpacity="0.2" stroke={color} strokeWidth="2" strokeLinejoin="round" />
            {shape.map(([x, v], i) => {
              const [nx, ny] = shape[(i + 1) % shape.length];
              const long = Math.hypot(nx - x, ny - v);
              const [ox, oy] = [(-(ny - v) / long) * 13 * inward, ((nx - x) / long) * 13 * inward];
              const text = lengthText(lengths[i], metric);
              const [tx, ty] = place([x + ox, v + oy], [nx + ox, ny + oy], text.length * 5.6);
              return <text key={i} transform={`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${turnOf([x, v], [nx, ny]).toFixed(1)})`} className="sheet-length">{text}</text>;
            })}
            {shape.map(([x, v], i) => (
              <g key={i} transform={`translate(${x.toFixed(1)} ${v.toFixed(1)})`}>
                <circle r="9" />
                <text className="sheet-number">{i + 1}</text>
              </g>
            ))}
          </g>
        );
      })}
    </Panel>
  );
}

/** Shapes that share their sides, each with its own color up to the middle of the line between them. */
function Faces({ id, shapes, opacity, stroke }: { id: string; shapes: { color: string; shape: Spot[] }[]; opacity: number; stroke: number }) {
  return shapes.map(({ color, shape }, i) => (
    <g key={color}>
      <clipPath id={`${id}-${i}`}><polygon points={join(shape)} /></clipPath>
      <polygon points={join(shape)} clipPath={`url(#${id}-${i})`} fill={color} fillOpacity={opacity} stroke={color} strokeWidth={stroke * 2} />
    </g>
  ));
}

function labelsOf(sample: Sample, put: (spot: Spot) => Spot, metric: boolean) {
  const place = placer(16);
  return roofLines.map(([from, to]) => {
    const [a, b] = [put(from), put(to)];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const long = Math.hypot(dx, dy);
    const text = lengthText(Math.hypot(to[0] - from[0], to[1] - from[1]) * sample.scale, metric);
    const wide = text.length * 4.4 + (metric ? 8 : 5);
    const middle: Spot = [a[0] + dx / 2, a[1] + dy / 2];
    // No room on a very short line: its length stands below it, at the end of a thin line.
    if (long < wide) return { text, wide, middle, at: [middle[0] + 8, middle[1] + 58] as Spot, turn: 0, beside: true };
    return { text, wide, middle, at: place(a, b, wide), turn: turnOf(a, b), beside: false };
  });
}

function RoofPlan({ sample, y, height, metric }: PlanProps) {
  const put = fitTo(sample, y, height, 34, 9);
  const dots = [...new Map(sample.shapes.flatMap(({ corners }) => corners).map((spot) => [String(spot), put(spot)])).values()];
  return (
    <Panel y={y} height={height}>
      <Faces id="roof-plan" shapes={sample.shapes.map(({ color, corners }) => ({ color, shape: corners.map(put) }))} opacity={0.2} stroke={1.3} />
      {labelsOf(sample, put, metric).map(({ text, wide, middle, at: [x, v], turn, beside }, i) => (
        <g key={i}>
          {beside && <path d={`M${middle.map((n) => n.toFixed(1)).join(" ")}L${x.toFixed(1)} ${v.toFixed(1)}`} stroke="#8e8e93" strokeWidth="0.8" />}
          <g transform={`translate(${x.toFixed(1)} ${v.toFixed(1)}) rotate(${turn.toFixed(1)})`}>
            <rect x={-wide / 2} y="-6" width={wide} height="12" rx="2.5" fill="#fff" />
            <text className="sheet-line">{text}</text>
          </g>
        </g>
      ))}
      {dots.map(([x, v], i) => <circle key={i} cx={x.toFixed(1)} cy={v.toFixed(1)} r="2.6" fill="#1d1d1f" />)}
    </Panel>
  );
}

/** The aerial picture with the same shapes on it. */
function Aerial({ sample, y, height, faces }: { sample: Sample; y: number; height: number; faces?: boolean }) {
  const { src, x, y: top, width, height: tall } = sample.map;
  const k = INNER / width;
  const shapes = sample.shapes.map(({ color, corners }) => ({ color, shape: corners.map(([px, py]): Spot => [(px - x) * k, (py - top) * k]) }));
  return (
    <svg x={PAGE.edge} y={y} width={INNER} height={height} viewBox={`0 0 ${INNER} ${height}`}>
      <image href={src} width={INNER} height={tall * k} preserveAspectRatio="none" clipPath="inset(0 round 8px)" />
      {faces ? (
        <>
          <Faces id="roof-photo" shapes={shapes} opacity={0.34} stroke={1.5} />
          {shapes.flatMap(({ shape }) => shape).map(([px, py], i) => <circle key={i} cx={px.toFixed(1)} cy={py.toFixed(1)} r="2.8" fill="#fff" />)}
        </>
      ) : shapes.map(({ color, shape }) => (
        <g key={color} fill={color}>
          <polygon points={join(shape)} fillOpacity="0.3" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
          {shape.map(([px, py], i) => (
            <g key={i} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)})`}>
              <circle r="5.6" stroke="#fff" strokeWidth="1.2" />
              <text className="sheet-number sheet-number-small">{i + 1}</text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

const Rule = ({ y }: { y: number }) => <line x1={PAGE.edge} x2={PAGE.w - PAGE.edge} y1={y} y2={y} stroke="#e3e3e3" strokeWidth="0.8" />;

function Heading({ y, children }: { y: number; children: string }) {
  return <><text x={PAGE.edge} y={y + 13} fontSize="14.5" fontWeight="600">{children}</text><Rule y={y + 22} /></>;
}

function Row({ x = PAGE.edge, y, width = INNER, name, value, strong }: { x?: number; y: number; width?: number; name: string; value: string; strong?: boolean }) {
  return (
    <>
      <text x={x} y={y + 12} fill="#555">{name}</text>
      <text x={x + width} y={y + 12} textAnchor="end" fontWeight={strong ? 700 : 500}>{value}</text>
    </>
  );
}

function Sheet({ number, name, children }: { number: number; name: string; children: React.ReactNode }) {
  return (
    <svg className="sheet" viewBox={`0 0 ${PAGE.w} ${PAGE.h}`} role="img" aria-label={name} fontSize="12.5" fill="#000">
      <rect width={PAGE.w} height={PAGE.h} fill="#fff" />
      {children}
      <g fontSize="9.5" fill="#999">
        <text x={PAGE.edge} y={PAGE.h - 21}>Page {number}</text>
        <text x={PAGE.w - PAGE.edge} y={PAGE.h - 21} textAnchor="end">Generated by SurfacePro</text>
      </g>
    </svg>
  );
}

/**
 * The PDF the app makes, in English like the app itself, drawn sharp at any size and in the visitor's units: the plan on the first page; the map, the
 * totals and every side on the second. A roof has a shape for each of its faces, so no line stays without its length. The sheets lift off the table and slide apart once, when they come into view.
 */
export function Report({ of = "land" }: { of?: keyof typeof reports }) {
  const metric = useMetric();
  const ui = useUi();
  const root = useRef<HTMLDivElement>(null);
  const sample: Sample = reports[of];
  const roof = of === "roof";

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      // Put the sheets back in a pile while they are still off screen.
      if (!entry.isIntersecting) el.dataset.open = "false";
      if (entry.intersectionRatio < 0.35) return;
      io.disconnect();
      if (el.dataset.open === "false") el.dataset.open = "true";
    }, { threshold: [0, 0.35] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const lists = sample.shapes.map(({ corners }) => sidesOf(corners, sample.scale));
  const total = sample.shapes.reduce((sum, { corners }) => sum + Math.abs(signed(corners)), 0) * sample.scale ** 2;
  const around = lists.flat().reduce((a, b) => a + b);
  const points = lists.flat().length;
  const rows: [string, string][] = [
    ["Area", sample.area(total, metric)],
    ["Perimeter", lengthText(around, metric)],
    ["Points", `${points}`],
    ["Polygons", `${lists.length}`],
    ["Mode", "GPS Mode"],
    ["Date", sample.short],
    ["Coordinates", sample.place.map((v) => v.toFixed(6)).join(", ")],
  ];

  // A field gets the first page to itself. A roof is wider than tall, so the picture fits under its plan.
  const second = roof ? PAGE.edge : PAGE.edge + 216;
  const edges = second + 62 + rows.length * 20;
  const half = (INNER - 24) / 2;
  const heights = lists.map((lengths) => Math.ceil(lengths.length / 2) * 20 + 23);
  const tables = lists.map((lengths, i) => ({ i, top: edges + 30 + heights.slice(0, i).reduce((a, b) => a + b, 0), deep: Math.ceil(lengths.length / 2), lengths }));

  return (
    <div className="wrap">
      <div ref={root} className="report" data-front={roof ? "first" : "last"} data-open="true">
        <Sheet number={1} name={ui.alt.reportFirst}>
          <image href="/logo.webp" x={PAGE.edge} y="38" width="17" height="17" />
          <text x={PAGE.edge + 23} y="51" fontSize="11.5" fontWeight="500" fill="#555">SurfacePro Report</text>
          <text x={PAGE.edge} y="83" fontSize="23" fontWeight="700" letterSpacing="-0.4">{sample.name}</text>
          <text x={PAGE.edge} y="105" fontSize="13" fill="#555">{sample.date}  •  GPS Mode</text>
          <Rule y={120} />
          {roof ? (
            <>
              <RoofPlan sample={sample} y={136} height={344} metric={metric} />
              <Aerial sample={sample} y={494} height={290} faces />
            </>
          ) : <Drawing sample={sample} y={136} height={666} metric={metric} />}
        </Sheet>
        <Sheet number={2} name={ui.alt.reportSecond}>
          {!roof && <Aerial sample={sample} y={PAGE.edge} height={200} />}
          <Heading y={second}>Measurement Summary</Heading>
          {rows.map(([k, v], i) => <Row key={k} y={second + 30 + i * 20} name={k} value={v} strong={i === 0} />)}
          <text x={PAGE.edge} y={second + 42 + rows.length * 20} fill="#007aff" textDecoration="underline">Open in Google Maps</text>
          <Heading y={edges}>Edge Lengths</Heading>
          {tables.map(({ i, top, deep, lengths }) => (
            <g key={i}>
              <circle cx={PAGE.edge + 4} cy={top + 7.5} r="4" fill={sample.shapes[i].color} />
              <text x={PAGE.edge + 13} y={top + 12} fill="#555">Polygon {i + 1}</text>
              {lengths.map((m, n) => (
                <Row key={n} x={PAGE.edge + (n < deep ? 0 : half + 24)} y={top + 18 + (n % deep) * 20} width={half} name={`${n + 1} → ${((n + 1) % lengths.length) + 1}`} value={lengthText(m, metric)} />
              ))}
            </g>
          ))}
        </Sheet>
      </div>
    </div>
  );
}
