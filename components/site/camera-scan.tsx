"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useNum, useUi } from "@/lib/i18n/client";
import { getScene, type Spot } from "@/lib/scenes";
import { M2_PER_FT2, M_PER_FT, useMetric } from "@/lib/units";

const SCANNED = 0.3;

/** One pass of the scan over the floor, and the time from one pass to the next. */
const PASS = 1150;
const PASSES = 1750;
const WAIT = 1000;
const HOLD = 210;
const DRAW = 340;
const SETTLE = 500;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const glide = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** When the ring leaves for each corner and when it gets there: a longer side takes longer. */
function plan(route: Spot[]) {
  let now = WAIT;
  return route.slice(1).map((to, i) => {
    const leave = now;
    const arrive = leave + 290 + 115 * Math.hypot(to[0] - route[i][0], to[1] - route[i][1]);
    now = arrive + HOLD;
    return { from: route[i], to, leave, arrive };
  });
}

/**
 * Measuring with the camera: the scan finds the floor, the ring goes from corner to corner, each tap leaves a marker and
 * the side behind it gets its length. The last side closes the shape and the area appears. Plays once in view.
 */
export function CameraScan({ scene, eager }: { scene: "alcove" | "terrace"; eager?: boolean }) {
  const { name, w, h, depth, front, corners, drawn, start, sides, area, card, tight, rows: scan, project, disc } = getScene(scene);
  const count = corners.length;
  const at = ([x, y]: Spot) => ({ left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%` });
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  const [placed, setPlaced] = useState(count + 1);
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGGElement>(null);
  const rows = useRef<(SVGPathElement | null)[]>([]);
  const walls = useRef<(SVGLineElement | null)[]>([]);
  const done = placed > count;

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const legs = plan([start, ...corners]);
    const last = legs[count - 1].arrive;
    const end = last + HOLD + DRAW;
    const draw = (now: number) => {
      // The scan lights up the floor row by row, front to back, and keeps passing over it until the room is measured.
      const settle = clamp((now - end) / SETTLE);
      const head = ((now % PASSES) / PASS) * (depth + 0.4);
      rows.current.forEach((row, i) => {
        const behind = head - scan[i].y;
        const found = now >= PASSES || behind > 0 ? 0.5 : 0;
        const glow = now > 0 && behind > 0 ? 0.5 * Math.exp(-behind / 0.65) : 0;
        row?.setAttribute("opacity", ((found + glow) * (1 - settle) + SCANNED * settle).toFixed(3));
      });
      // The ring travels over the floor and rests on each corner.
      const leg = legs.findLast((l) => now >= l.leave) ?? legs[0];
      const t = glide(clamp((now - leg.leave) / (leg.arrive - leg.leave)));
      const y = leg.from[1] + (leg.to[1] - leg.from[1]) * t;
      const [px, py] = project(leg.from[0] + (leg.to[0] - leg.from[0]) * t, y);
      const tap = 1 - 0.32 * Math.sin(Math.PI * clamp((now - leg.arrive + 90) / 260));
      const [rx, ry] = disc(0.2 * tap, y);
      ring.current?.setAttribute("transform", `translate(${px} ${py}) scale(${rx} ${ry})`);
      // Each wall is drawn from the last marker once the next one is placed.
      walls.current.forEach((line, i) => {
        const from = i < count - 1 ? legs[i + 1].arrive + 60 : last + HOLD;
        const p = 1 - (1 - clamp((now - from) / DRAW)) ** 3;
        const [a, b] = [drawn[i], drawn[(i + 1) % count]];
        line?.setAttribute("x2", `${a[0] + (b[0] - a[0]) * p}`);
        line?.setAttribute("y2", `${a[1] + (b[1] - a[1]) * p}`);
        line?.setAttribute("opacity", p > 0 ? "1" : "0");
      });
      if (view.current) view.current.style.scale = `${1.09 - 0.09 * glide(clamp(now / end))}`;
      setPlaced(now >= end ? count + 1 : legs.filter((l) => now >= l.arrive).length);
    };
    const io = new IntersectionObserver(([entry]) => {
      // Clear the markers first, so an unmeasured room waits until half of it is in view.
      draw(0);
      if (entry.intersectionRatio < 0.5) return;
      io.disconnect();
      let from = 0;
      const step = (time: number) => {
        from ||= time;
        draw(time - from);
        if (time - from < end + SETTLE) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: [0, 0.5] });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [corners, count, depth, disc, drawn, project, scan, start]);

  const length = (m: number) => (metric ? `${num(m, 2)} m` : `${num(m / M_PER_FT, 1)} ft`);

  return (
    <div className="wrap">
      <div ref={root} className="stage fit room" data-tight={tight} data-done={done}>
        <div ref={view} className="room-view">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/app/${name}-2400.webp`} srcSet={`/app/${name}-1200.webp 1200w, /app/${name}-2400.webp 2400w`} sizes="(max-width: 639px) 92vw, 1240px" width={2400} height={Math.round((2400 * h) / w)} loading={eager ? "eager" : "lazy"} decoding="async" alt={ui.alt[scene]} />
          <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
            <clipPath id={`behind-${name}`}><path clipRule="evenodd" d={`M0 0H${w}V${h}H0Z${front}`} /></clipPath>
            <g clipPath={`url(#behind-${name})`}>
              <g className="room-dots">
                {scan.map((row, i) => <path key={i} ref={(n) => { rows.current[i] = n; }} d={row.d} opacity={SCANNED} style={{ "--size": `${row.size.toFixed(2)}px` } as CSSProperties} />)}
              </g>
              <polygon className="room-fill" points={drawn.map((p) => p.join(",")).join(" ")} />
              {drawn.map(([x, y], i) => {
                const [nx, ny] = drawn[(i + 1) % count];
                return <line key={i} ref={(n) => { walls.current[i] = n; }} className="room-wall" x1={x} y1={y} x2={nx} y2={ny} />;
              })}
              <g ref={ring} className="room-ring" transform={`translate(${drawn[count - 1].join(" ")}) scale(0)`}>
                <circle r="1" />
                <circle r="0.16" className="room-ring-dot" />
              </g>
            </g>
          </svg>
          {drawn.map((p, i) => (
            <span key={i} className="mark-pin room-pin" data-on={placed > i} style={at(p)} aria-hidden="true">{i + 1}</span>
          ))}
          {sides.map((side, i) => (
            <span key={i} className="mark-length" data-minor={side.minor} data-on={i === count - 1 ? done : placed > i + 1} style={at(side.label)}>{length(side.length)}</span>
          ))}
          <p className="mark-area" style={at(project(...card))}>
            <b>{metric ? `${num(area, 2)} m²` : `${num(area / M2_PER_FT2, 1)} ft²`}</b>
            <span>{ui.perimeter} {length(sides.reduce((sum, side) => sum + side.length, 0))}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
