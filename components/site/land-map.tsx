"use client";

import { useEffect, useRef } from "react";
import { useNum, useUi } from "@/lib/i18n/client";
import { M2_PER_ACRE, M2_PER_FT2, M_PER_FT, useMetric } from "@/lib/units";

type Spot = [number, number];
type Num = ReturnType<typeof useNum>;

/** The near picture is 1600 x 686 units, three feet of ground each. The wide one shows three times as much either way. */
const W = 1600;
const H = 686;
const FEET = 3;
/** Corners on the edge of the crop, in order. Eight: the most the free version allows. */
const field: Spot[] = [[599, 199], [793, 160], [980, 232], [1026, 409], [839, 526], [708, 452], [593, 495], [643, 351]];
const count = field.length;
const next = (i: number) => field[(i + 1) % count];
const sides = field.map(([x, y], i) => Math.hypot(next(i)[0] - x, next(i)[1] - y));

/** Square feet inside, and feet around, a shape drawn so far. */
const size = (shape: Spot[]) => (Math.abs(shape.reduce((sum, [x, y], i) => {
  const [nx, ny] = shape[(i + 1) % shape.length];
  return sum + x * ny - nx * y;
}, 0)) / 2) * FEET ** 2;
const around = sides.reduce((a, b) => a + b) * FEET;

const areaText = (num: Num, ft2: number, metric: boolean) => num((ft2 * M2_PER_FT2) / (metric ? 10000 : M2_PER_ACRE), 2);
const lengthText = (num: Num, ft: number, metric: boolean) => (metric ? `${num(ft * M_PER_FT)} m` : `${num(ft)} ft`);

/** The way down, then corner by corner. A longer side takes longer. All in milliseconds. */
const DESCENT = 3400;
/** A moment for the browser to prepare the large pictures before anything moves. */
const SETTLE = 220;
const TURN = (-9 * Math.PI) / 180;
let clock = DESCENT - 520;
const legs = sides.map((length) => {
  const start = clock;
  clock += 150 + length * 1.25;
  const end = clock;
  clock += 70;
  return { start, end };
});
const END = clock;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
/** Gathers speed quickly and takes a long time to settle, like a camera coming down. */
const fall = (t: number) => 1 - (1 - smooth(t)) ** 1.7;
const at = ([x, y]: Spot) => ({ left: `${((x / W) * 100).toFixed(3)}%`, top: `${((y / H) * 100).toFixed(3)}%` });
const join = (shape: Spot[]) => shape.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

/** The outline of the field with its corners, the length of every side and the area. */
function Marks() {
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  return (
    <div className="land-marks">
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <polygon className="land-fill" points={join(field)} />
        <polyline className="land-edge" points={join([...field, field[0]])} />
        <polyline points={join([...field, field[0]])} />
      </svg>
      {field.map(([x, y], i) => (
        <span key={i} className="mark-length" data-on="true" style={at([(x + next(i)[0]) / 2, (y + next(i)[1]) / 2])}>{lengthText(num, sides[i] * FEET, metric)}</span>
      ))}
      {field.map((corner, i) => (
        <span key={i} className="mark-pin" data-on="true" style={at(corner)} aria-hidden="true">{i + 1}</span>
      ))}
      <p className="mark-area" data-on="true" style={at([826, 338])}>
        <b><span data-live>{areaText(num, size(field), metric)}</span> <small>{metric ? ui.hectares : ui.acres}</small></b>
        {ui.perimeter} <span data-live>{lengthText(num, around, metric)}</span>
      </p>
    </div>
  );
}

/** The measured field without the flight, as the ground for something on top of it. */
export function LandStill() {
  const ui = useUi();
  return (
    <div className="land land-still" data-done="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="land-near" src="/app/land-2880.webp" srcSet="/app/land-1440.webp 1440w, /app/land-2880.webp 2880w" sizes="(max-width: 639px) 1120px, 1880px" width={2880} height={1235} decoding="async" alt={ui.alt.land} />
      <Marks />
    </div>
  );
}

/**
 * Land from above. The camera comes down through the clouds onto one field, pins land on its corners, and the area counts
 * up inside the line as it is drawn. Plays once in view; without motion or scripts the measured field is simply there.
 */
export function LandMap({ eager }: { eager?: boolean }) {
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  const root = useRef<HTMLDivElement>(null);
  const unit = useRef(metric);

  useEffect(() => { unit.current = metric; }, [metric]);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const part = <T extends Element>(name: string) => el.querySelector<T>(name)!;
    const near = part<HTMLElement>(".land-near");
    const wide = part<HTMLElement>(".land-wide");
    const clouds = part<HTMLElement>(".land-clouds");
    const fill = part<SVGPolygonElement>(".land-fill");
    const lines = [...el.querySelectorAll<SVGPolylineElement>("polyline")];
    const pins = [...el.querySelectorAll<HTMLElement>(".mark-pin")];
    const lengths = [...el.querySelectorAll<HTMLElement>(".mark-length")];
    const card = part<HTMLElement>(".mark-area");
    const [value, edge] = [...card.querySelectorAll("[data-live]")].map((node) => node.firstChild as Text);

    // Pixels per unit at the end, and the furthest out that still fills the frame while it is turned.
    let close = 1;
    let far = 1;
    const fit = () => {
      const [w, h] = [el.clientWidth / 2, el.clientHeight / 2];
      const [c, s] = [Math.cos(TURN), Math.abs(Math.sin(TURN))];
      close = near.offsetWidth / W;
      far = Math.max((w * c + h * s) / (1.5 * W - 10), (w * s + h * c) / (1.5 * H)) * 1.01;
      wide.style.width = `${3 * W * far}px`;
    };

    const draw = (now: number) => {
      const t = fall(clamp(now / DESCENT));
      if (now <= DESCENT + 100) {
        // Equal steps in time are equal ratios of height, so the ground comes closer at an even pace.
        const zoom = far * (close / far) ** t;
        const turn = `rotate(${(TURN * (1 - t)).toFixed(5)}rad)`;
        near.style.transform = `${turn} scale(${(zoom / close).toFixed(5)})`;
        // Never quite zero, so the browser prepares this picture before it is needed.
        near.style.opacity = `${Math.max(0.004, smooth(clamp((zoom / close - 0.36) / 0.22)))}`;
        wide.style.transform = `${turn} scale(${(zoom / far).toFixed(5)})`;
        clouds.style.transform = `${turn} scale(${((zoom / far) ** 1.35).toFixed(5)})`;
        clouds.style.opacity = `${1 - smooth(clamp((t - 0.12) / 0.5))}`;
      }
      let step = legs.findLastIndex(({ start }) => now >= start);
      const shape = step < 0 ? [] : field.slice(0, step + 1);
      if (step >= 0) {
        const p = smooth(clamp((now - legs[step].start) / (legs[step].end - legs[step].start)));
        const [[x, y], [nx, ny]] = [field[step], next(step)];
        shape.push([x + (nx - x) * p, y + (ny - y) * p]);
        if (p === 1) step += 1;
      }
      pins.forEach((pin, i) => { pin.dataset.on = `${i <= step}`; });
      lengths.forEach((label, i) => { label.dataset.on = `${i < step}`; });
      lines.forEach((line) => line.setAttribute("points", join(shape)));
      fill.setAttribute("points", join(shape));
      card.dataset.on = `${step >= 2}`;
      const drawn = shape.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - shape[i][0], y - shape[i][1]), 0) * FEET;
      value.nodeValue = areaText(num, size(shape), unit.current);
      edge.nodeValue = lengthText(num, drawn, unit.current);
      el.dataset.done = `${now >= END}`;
    };

    let frame = 0;
    let gone = false;
    const io = new IntersectionObserver(([entry]) => {
      // Go back up while the picture is still off screen.
      if (el.dataset.play !== "true") {
        fit();
        draw(0);
        el.dataset.play = "ready";
        el.dataset.seen = "true";
      }
      if (entry.intersectionRatio < 0.5) return;
      io.disconnect();
      const pictures = [...el.querySelectorAll("img")].map((img) => img.decode().catch(() => {}));
      Promise.all(pictures).then(() => {
        if (gone) return;
        fit();
        el.dataset.play = "true";
        let from = 0;
        const run = (time: number) => {
          from ||= time + SETTLE;
          draw(Math.max(0, time - from));
          if (time - from < END) frame = requestAnimationFrame(run);
          else delete el.dataset.play;
        };
        frame = requestAnimationFrame(run);
      });
    }, { threshold: [0, 0.5] });
    io.observe(el);
    return () => {
      gone = true;
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [num]);

  const loading = eager ? "eager" : "lazy";
  return (
    <div className="wrap">
      <div ref={root} className="stage fit land" data-done="true" data-eager={eager}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="land-wide" src="/app/land-wide-2880.webp" srcSet="/app/land-wide-1440.webp 1440w, /app/land-wide-2880.webp 2880w" sizes="(max-width: 639px) 720px, 1560px" width={2880} height={1235} loading={loading} decoding="async" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="land-near" src="/app/land-2880.webp" srcSet="/app/land-1440.webp 1440w, /app/land-2880.webp 2880w" sizes="(max-width: 639px) 1120px, 1880px" width={2880} height={1235} loading={loading} decoding="async"
          alt={ui.alt.land} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="land-clouds" src="/app/clouds.webp" width={1400} height={900} loading={loading} decoding="async" alt="" />
        <Marks />
      </div>
    </div>
  );
}
