"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useNum, useUi } from "@/lib/i18n/client";
import { M2_PER_FT2, useMetric } from "@/lib/units";

type Spot = [number, number];

/** The picture is 1600 x 686 units; a foot of ground is 6.2 of them, counted from the back left corner of the lot. */
const W = 1600;
const H = 686;
const FOOT = 6.2;
const place = ([x, y]: Spot): Spot => [478 + x * FOOT, 28 + y * FOOT];
const at = (spot: Spot) => {
  const [x, y] = place(spot);
  return { left: `${((x / W) * 100).toFixed(3)}%`, top: `${((y / H) * 100).toFixed(3)}%` };
};

/** Corners in feet, on the edges of the grass in the picture. Eight at most: the limit of the free version. */
const lawns: { name: "front" | "side" | "back"; color: string; corners: Spot[]; label: Spot }[] = [
  { name: "front", color: "#30d158", corners: [[3, 74], [24, 74], [30, 79], [57, 79], [57, 91], [3, 91]], label: [43.5, 85] },
  { name: "side", color: "#ff9f0a", corners: [[3, 39], [18, 39], [18, 62], [13, 69], [3, 69]], label: [10.5, 50.5] },
  { name: "back", color: "#0a84ff", corners: [[3, 3], [101, 3], [101, 34], [74, 34], [66, 22], [40, 22], [33, 34], [3, 34]], label: [53, 12.2] },
];
const size = (corners: Spot[]) => Math.abs(corners.reduce((sum, [x, y], i) => {
  const [nx, ny] = corners[(i + 1) % corners.length];
  return sum + x * ny - nx * y;
}, 0)) / 2;
const areas = lawns.map(({ corners }) => size(corners));

/** When each side is drawn, in milliseconds: corner by corner, one lawn after the other. A longer side takes longer. */
const HOLD = 420;
let clock = 500;
const plan = lawns.map(({ corners }) => {
  const sides = corners.map((from, i) => {
    const to = corners[(i + 1) % corners.length];
    const start = clock;
    clock += 130 + 5.2 * Math.hypot(to[0] - from[0], to[1] - from[1]);
    return { from: place(from), to: place(to), start, end: clock };
  });
  const closed = clock;
  clock += HOLD;
  return { sides, closed };
});
const END = clock;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * A house from straight above. The front, side and back lawns are outlined one after another, each gets its area when it
 * closes, and the total comes last. Plays once in view; without motion or scripts the finished map is simply there.
 */
export function LawnMap() {
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  const root = useRef<HTMLDivElement>(null);
  const area = (ft2: number) => (metric ? `${num(ft2 * M2_PER_FT2)} m²` : `${num(ft2)} ft²`);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const groups = plan.map((lawn, i) => ({
      ...lawn,
      lines: [...el.querySelectorAll<SVGLineElement>(`line[data-lawn="${i}"]`)],
      pins: [...el.querySelectorAll<HTMLElement>(`.mark-pin[data-lawn="${i}"]`)],
      results: [...el.querySelectorAll<HTMLElement | SVGElement>(`[data-result="${i}"]`)],
    }));
    let frame = 0;
    const draw = (now: number) => {
      for (const { sides, closed, lines, pins, results } of groups) {
        sides.forEach(({ from, to, start, end }, i) => {
          const t = ease(clamp((now - start) / (end - start)));
          lines[i].setAttribute("x2", (from[0] + (to[0] - from[0]) * t).toFixed(2));
          lines[i].setAttribute("y2", (from[1] + (to[1] - from[1]) * t).toFixed(2));
          lines[i].style.opacity = t > 0 ? "1" : "0";
          pins[i].dataset.on = `${now >= start - 60}`;
        });
        results.forEach((node) => { node.dataset.on = `${now >= closed}`; });
      }
      el.dataset.done = `${now >= END}`;
    };
    const io = new IntersectionObserver(([entry]) => {
      // Clear the map while it is still off screen.
      if (!entry.isIntersecting) draw(0);
      if (entry.intersectionRatio < 0.5) return;
      io.disconnect();
      let start = 0;
      const step = (now: number) => {
        start ||= now;
        draw(now - start);
        if (now - start < END) frame = requestAnimationFrame(step);
      };
      draw(0);
      frame = requestAnimationFrame(step);
    }, { threshold: [0, 0.5] });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="wrap">
      <div ref={root} className="stage fit lawn" data-done="true">
        <div className="lawn-view">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/app/lawns-2560.webp" srcSet="/app/lawns-1280.webp 1280w, /app/lawns-2560.webp 2560w" sizes="(max-width: 639px) 720px, 1640px" width={2560} height={1098} loading="lazy" decoding="async"
            alt={ui.alt.lawns} />
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            {plan.map(({ sides }, i) => (
              <g key={i} style={{ "--c": lawns[i].color } as CSSProperties}>
                <polygon data-result={i} data-on="true" points={sides.map(({ from }) => from.map((v) => v.toFixed(2)).join(",")).join(" ")} />
                {sides.map(({ from, to }, k) => <line key={k} data-lawn={i} x1={from[0].toFixed(2)} y1={from[1].toFixed(2)} x2={to[0].toFixed(2)} y2={to[1].toFixed(2)} />)}
              </g>
            ))}
          </svg>
          {lawns.map(({ color, corners }, i) => corners.map((corner, k) => (
            <span key={`${i}-${k}`} className="mark-pin" data-lawn={i} data-on="true" style={{ ...at(corner), "--c": color } as CSSProperties} aria-hidden="true">{k + 1}</span>
          )))}
          {lawns.map(({ name, label }, i) => (
            <p key={name} className="lawn-size" data-result={i} data-on="true" style={at(label)}><b>{area(areas[i])}</b>{ui[name]}</p>
          ))}
          <p className="mark-area" style={at([52, 53])}><b>{area(areas.reduce((a, b) => a + b))}</b>{ui.allLawns}</p>
        </div>
      </div>
    </div>
  );
}
