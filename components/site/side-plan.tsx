"use client";

import { useEffect, useRef } from "react";
import { useNum, useUi } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/langs";
import { getScene } from "@/lib/scenes";
import { M2_PER_FT2, M_PER_FT, useMetric } from "@/lib/units";

type Spot = [number, number];
type Num = ReturnType<typeof useNum>;
type View = { pitch: number; yaw: number; zoom: number; lift: number };
type Project = (x: number, y: number, z?: number) => Spot;

/** The deck from the camera demo, turned so its long side lies flat. Drawn at 100 units per meter. */
const { corners: tapped, area, sides: measured } = getScene("terrace");
const corners = tapped.map(([away, across]): Spot => [across, away]);
const count = corners.length;
const next = (i: number) => corners[(i + 1) % count];
const lengths = measured.map(({ length }) => length);
const around = lengths.reduce((a, b) => a + b);
const middle: Spot = [3.23, 2.44];

/** How far outside its side each dimension line runs, in meters. The two along the bottom share one level. */
const offsets = [0.42, 0.42, 0.42, 0.62, 0, 0.58, 0.42, 0.62];
const level = Math.max(...corners.map(([, y]) => y)) + 0.42;
const dimensions = corners.map((a, i) => {
  const b = next(i);
  const [nx, ny] = [(b[1] - a[1]) / lengths[i], -(b[0] - a[0]) / lengths[i]];
  const out = i === 4 || i === 6 ? level - Math.max(a[1], b[1]) : offsets[i];
  return { a, b, nx, ny, out };
});

const flat: View = { pitch: 0, yaw: 0, zoom: 1, lift: 0 };
const DISTANCE = 11;
const WALL = 1.1;

/** Where a spot on the plan, or above it, appears for a camera looking down at the middle. */
function look({ pitch, yaw, zoom, lift }: View): Project {
  const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
  return (x, y, z = 0) => {
    const [dx, dy] = [x - middle[0], y - middle[1]];
    const [u, v] = [dx * cy - dy * sy, dx * sy + dy * cy];
    const near = (zoom * DISTANCE) / (DISTANCE - v * sp - z * cp);
    return [(middle[0] + u * near) * 100, (middle[1] + (v * cp - z * sp) * near + lift) * 100];
  };
}

const at = ([x, y]: Spot) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const mix = (a: Spot, b: Spot, t: number): Spot => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

function gridPath(p: Project) {
  let d = "";
  for (let i = -16; i <= 16; i++) {
    const s = i * 0.5;
    d += `M${at(p(middle[0] + s, middle[1] - 8))}L${at(p(middle[0] + s, middle[1] + 8))}M${at(p(middle[0] - 8, middle[1] + s))}L${at(p(middle[0] + 8, middle[1] + s))}`;
  }
  return d;
}

/** Two thin lines out from the corners, then the dimension line between them, growing from its middle. */
function dimensionPath(p: Project, i: number, reach: number, spread: number) {
  const { a, b, nx, ny, out } = dimensions[i];
  const off = ([x, y]: Spot, by: number): Spot => [x + nx * by, y + ny * by];
  let d = "";
  if (reach > 0) for (const c of [a, b]) d += `M${at(p(...off(c, 0.14)))}L${at(p(...off(c, 0.14 + (out - 0.04) * reach)))}`;
  if (spread > 0) {
    const [from, to] = [off(a, out), off(b, out)];
    const [s, e] = [mix(from, to, 0.5 - spread / 2), mix(from, to, 0.5 + spread / 2)];
    d += `M${at(p(...s))}L${at(p(...e))}`;
  }
  return d;
}

const labelAt = (i: number): Spot => {
  const { a, b, nx, ny, out } = dimensions[i];
  const [x, y] = mix(a, b, 0.5);
  return [(x + nx * out) * 100, (y + ny * out) * 100];
};

/** The camera rises over the shape, then the sides are measured one after another. In milliseconds. */
const RISE = 2600;
const EVERY = 230;
const SIDE = 620;
const FIRST = RISE - 260;
const END = FIRST + EVERY * (count - 1) + SIDE;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const settle = (t: number) => 1 - (1 - smooth(t)) ** 1.6;

const areaText = (num: Num, metric: boolean, part = 1) => (metric ? num(area * part, 2) : num((area / M2_PER_FT2) * part, 1));
const lengthText = (num: Num, m: number, metric: boolean) => (metric ? `${num(m, 2)} m` : `${num(m / M_PER_FT, 1)} ft`);

const rest = look(flat);
const outline = corners.map((c) => at(rest(...c))).join(" ");

/**
 * The finished drawing. It starts as a space seen from the side; the camera rises until it is a flat plan, and every side
 * gets its dimension line and length. Plays once in view; without motion or scripts the plan is simply there.
 */
export function SidePlan() {
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  const root = useRef<HTMLDivElement>(null);
  const unit = useRef(metric);

  useEffect(() => { unit.current = metric; }, [metric]);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const all = <T extends Element>(name: string) => [...el.querySelectorAll<T>(name)];
    const [grid] = all<SVGPathElement>(".plan-grid path");
    const [floor] = all<SVGPolygonElement>(".plan-floor");
    const walls = all<SVGPathElement>(".plan-wall");
    const edges = all<SVGLineElement>(".plan-edge");
    const lit = all<SVGLineElement>(".plan-lit");
    const drawn = all<SVGPathElement>(".plan-dimension");
    const labels = all<SVGTextElement>(".plan-length");
    const pins = all<SVGGElement>(".plan-pin");
    const [value, edge] = all("[data-live]").map((node) => node.firstChild as Text);

    const line = (node: SVGLineElement, [x1, y1]: Spot, [x2, y2]: Spot) => {
      node.setAttribute("x1", x1.toFixed(1));
      node.setAttribute("y1", y1.toFixed(1));
      node.setAttribute("x2", x2.toFixed(1));
      node.setAttribute("y2", y2.toFixed(1));
    };

    const draw = (now: number) => {
      const t = settle(clamp(now / RISE));
      if (now <= RISE + 100) {
        const p = look({ pitch: 1.08 * (1 - t), yaw: -0.72 * (1 - t), zoom: 1 - 0.2 * (1 - t), lift: 0.12 * (1 - t) });
        const top = WALL * (1 - smooth(clamp((t - 0.3) / 0.66)));
        grid.setAttribute("d", gridPath(p));
        floor.setAttribute("points", corners.map((c) => at(p(...c))).join(" "));
        corners.forEach((c, i) => {
          const n = next(i);
          walls[i].setAttribute("d", `M${at(p(...c))}L${at(p(...n))}L${at(p(...n, top))}L${at(p(...c, top))}Z`);
          walls[i].style.opacity = `${smooth(clamp(top / 0.5))}`;
          line(edges[i], p(...c), p(...n));
          pins[i].setAttribute("transform", `translate(${at(p(...c))})`);
        });
      }
      corners.forEach((c, i) => {
        const k = clamp((now - FIRST - i * EVERY) / SIDE);
        lit[i].style.opacity = k > 0 ? "1" : "0";
        line(lit[i], rest(...c), rest(...mix(c, next(i), smooth(clamp(k / 0.7)))));
        drawn[i].setAttribute("d", dimensionPath(rest, i, smooth(clamp(k / 0.4)), smooth(clamp((k - 0.2) / 0.8))));
        labels[i].dataset.on = `${k > 0.45}`;
        pins[i].dataset.on = `${k > 0 || now >= FIRST + EVERY * count}`;
      });
      const part = smooth(clamp((now - FIRST) / (END - FIRST)));
      value.nodeValue = areaText(num, unit.current, part);
      edge.nodeValue = lengthText(num, around * part, unit.current);
      el.dataset.total = `${now >= FIRST}`;
      el.dataset.done = `${now >= END}`;
    };

    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      // Lean the plan back while it is still off screen.
      draw(0);
      if (entry.intersectionRatio < 0.5) return;
      io.disconnect();
      let from = 0;
      const run = (time: number) => {
        from ||= time;
        draw(time - from);
        if (time - from < END) frame = requestAnimationFrame(run);
      };
      frame = requestAnimationFrame(run);
    }, { threshold: [0, 0.5] });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [num]);

  const label = fill(ui.alt.plan, { area: `${areaText(num, metric)} ${metric ? "m²" : "ft²"}`, around: lengthText(num, around, metric) });
  return (
    <div className="wrap">
      <div ref={root} className="plan" data-total="true" data-done="true">
        <svg className="plan-grid" viewBox="-116 -70 882 632" aria-hidden="true"><path d={gridPath(rest)} /></svg>
        <svg viewBox="-116 -70 882 632" role="img" aria-label={label}>
          <polygon className="plan-floor" points={outline} />
          {corners.map((c, i) => <path key={i} className="plan-wall" d={`M${at(rest(...c))}L${at(rest(...next(i)))}`} style={{ opacity: 0 }} />)}
          {corners.map((_, i) => <path key={i} className="plan-dimension" d={dimensionPath(rest, i, 1, 1)} />)}
          {["plan-edge", "plan-lit"].map((name) => corners.map((c, i) => {
            const [[x1, y1], [x2, y2]] = [rest(...c), rest(...next(i))];
            return <line key={`${name}${i}`} className={name} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} />;
          }))}
          {corners.map((c, i) => (
            <g key={i} className="plan-pin" data-on="true" transform={`translate(${at(rest(...c))})`}>
              <circle />
              <text textAnchor="middle" dominantBaseline="central">{i + 1}</text>
            </g>
          ))}
          {lengths.map((m, i) => {
            const [x, y] = labelAt(i);
            return <text key={i} className="plan-length" data-on="true" x={x.toFixed(1)} y={y.toFixed(1)} textAnchor="middle" dominantBaseline="central">{lengthText(num, m, metric)}</text>;
          })}
          <g className="plan-total" textAnchor="middle">
            <text className="plan-area" x="322" y="252"><tspan data-live>{areaText(num, metric)}</tspan>{metric ? " m²" : " ft²"}</text>
            <text className="plan-around" x="322" y="304">{ui.perimeter} <tspan data-live>{lengthText(num, around, metric)}</tspan></text>
          </g>
        </svg>
      </div>
    </div>
  );
}
