"use client";

import { useEffect, useRef, useState } from "react";
import { useNum, useUi } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/langs";
import { camera, clamp, createRelief, groundAt, LAYER_FT, layersAt, locate, project, RAD, RISE, STEM, type Size, type View } from "@/lib/relief";
import { M2_PER_ACRE, M2_PER_FT2, M_PER_FT, useMetric } from "@/lib/units";

const W = 1600;
const H = 1000;
/** Meters of ground per unit of the drawing. The area below is computed from the shape, not typed in. */
const SCALE = 0.25;
const points = [[470, 250], [830, 190], [1130, 330], [1180, 620], [860, 790], [520, 680]];
const [first, last] = [points[0], points[5]];
const area = Math.abs(points.reduce((sum, [x, y], i) => {
  const [nx, ny] = points[(i + 1) % points.length];
  return sum + x * ny - nx * y;
}, 0) / 2) * SCALE ** 2;
const altitude = 1362 * M_PER_FT;
/** Where each layer's altitude is written: on its edge, facing the camera, clear of the other labels. The last one stands on the summit. */
const marks = [[410, 829], [995, 981], [1280, 947], [230, 843], [395, 483], [1220, 689], [1385, 841], [995, 731], [395, 299], [1280, 345], [1055, 313], [1155, 230]]
  .map(([x, y], i, all) => ({ x, y, layer: layersAt(x, y), lift: i === all.length - 1 ? 48 : 0 }));

const at = ([x, y]: number[]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });
const line = points.map((p) => p.join(",")).join(" ");
const DELAY = 350;
const DURATION = 5000;
/** The way the walker faces, from 6 to 1, in degrees clockwise from up. */
const heading = (Math.atan2(first[0] - last[0], last[1] - first[1]) * 180) / Math.PI;

/** A steady walking pace, with a short start and stop. */
const RAMP = 0.08;
const pace = (t: number) => {
  const edge = 2 * RAMP * (1 - RAMP);
  if (t < RAMP) return t ** 2 / edge;
  if (t > 1 - RAMP) return 1 - (1 - t) ** 2 / edge;
  return (t - RAMP / 2) / (1 - RAMP);
};

const spot = ([x, y]: number[]) => ({ "--x": x / W, "--y": y / H }) as React.CSSProperties;

/**
 * Walking a boundary. The camera starts low, where each layer of the ground shows its altitude, and rises until it looks
 * straight down. On the way six corners are marked; the current position walks a fixed path from 6 back to 1 and leaves its
 * steps on it. Only on arrival does the last side close and the area appear. Plays once when it comes into view. Without motion it simply shows the finished shape.
 */
export function WalkMap() {
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  const [phase, setPhase] = useState<"rising" | "walking" | "done">("done");
  const [origin, setOrigin] = useState(5);
  const root = useRef<HTMLDivElement>(null);
  const steps = useRef<SVGLineElement>(null);
  const here = useRef<HTMLSpanElement>(null);
  const picture = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const plan = useRef<HTMLDivElement>(null);
  const over = useRef<SVGSVGElement>(null);
  const tags = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const place = (t: number) => {
      const x = last[0] + (first[0] - last[0]) * t;
      const y = last[1] + (first[1] - last[1]) * t;
      steps.current?.setAttribute("x2", `${x}`);
      steps.current?.setAttribute("y2", `${y}`);
      here.current?.style.setProperty("--x", `${x / W}`);
      here.current?.style.setProperty("--y", `${y / H}`);
    };
    const pins = [...el.querySelectorAll<HTMLElement>(".mark-pin")];
    // Kept here, because the page may already be gone when a late measurement comes in.
    const [flat, lines] = [plan.current!, over.current!];
    const stems = [...lines.querySelectorAll("line")];
    const [ground, outline, ahead] = [...lines.querySelectorAll<SVGPolygonElement | SVGPolylineElement>("polygon, polyline")];
    const labels = [...tags.current!.children] as HTMLElement[];
    let relief: ReturnType<typeof createRelief> = null;
    let started = false;
    let gone = false;
    let size: Size = { w: 0, h: 0 };
    let corners: { px: number; py: number; x: number; y: number }[] = [];

    const measure = () => {
      const [stage, map] = [el.getBoundingClientRect(), flat.getBoundingClientRect()];
      size = { w: stage.width, h: stage.height };
      corners = points.map(([x, y]) => {
        const [px, py] = [map.left - stage.left + (x / W) * map.width, map.top - stage.top + (y / H) * map.height];
        const [lx, ly] = locate(size, px, py);
        return { px, py, x: lx, y: ly };
      });
      setOrigin(layersAt(corners[5].x, corners[5].y));
    };
    /** A side laid over the ground: it climbs and drops with every layer. */
    const drape = (view: View, route: typeof corners) => route.slice(1).flatMap((b, i) => Array.from({ length: 48 }, (_, k) => {
      const [x, y] = [route[i].x + ((b.x - route[i].x) * k) / 47, route[i].y + ((b.y - route[i].y) * k) / 47];
      return project(view, size, x, y, groundAt(x, y)).map((v) => v.toFixed(1)).join(",");
    })).join(" ");
    /** One moment of the camera's rise, from 0 to 1. */
    const rise = (t: number) => {
      if (!relief) return;
      const view = camera(t, size, relief.layers);
      relief.draw(view, size);
      corners.forEach(({ px, py, x, y }, i) => {
        const z = groundAt(x, y);
        const [fx, fy] = project(view, size, x, y, z);
        const [hx, hy] = project(view, size, x, y, z + STEM);
        pins[i].style.translate = `calc(-50% + ${(hx - px).toFixed(2)}px) calc(-50% + ${(hy - py).toFixed(2)}px)`;
        // The corners are set one after another once the altitudes have been read.
        pins[i].dataset.wait = stems[i].dataset.wait = `${view.tilt > (50 - i * 3) * RAD}`;
        for (const [name, v] of Object.entries({ x1: fx, y1: fy, x2: hx, y2: hy })) stems[i].setAttribute(name, v.toFixed(1));
      });
      marks.forEach(({ layer, x, y, lift }, i) => {
        const [tx, ty] = project(view, size, x, y, groundAt(x, y) + lift);
        labels[i].style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        const inside = tx > 34 && tx < size.w - 34 && ty > 16 && ty < size.h - 26;
        labels[i].dataset.on = `${view.lit >= layer && view.tilt > 47 * RAD && inside}`;
      });
      // The boundary is drawn on the ground once the camera is high enough to see all of it.
      const seen = clamp((33 * RAD - view.tilt) / (13 * RAD));
      lines.style.setProperty("--seen", `${seen}`);
      if (seen) {
        const sides = drape(view, corners);
        ground.setAttribute("points", sides);
        outline.setAttribute("points", sides);
        ahead.setAttribute("points", drape(view, [corners[5], corners[0]]));
      }
    };
    const land = () => pins.forEach((pin) => {
      pin.style.removeProperty("translate");
      delete pin.dataset.wait;
    });
    const reset = () => {
      place(0);
      setPhase(relief ? "rising" : "walking");
    };
    // Build the model a little before the map scrolls into view.
    const early = new IntersectionObserver(([entry]) => {
      const img = picture.current;
      if (!entry.isIntersecting || !img) return;
      early.disconnect();
      img.decode().then(() => {
        if (started || gone) return;
        relief = createRelief(canvas.current!, img);
        measure();
        rise(0);
        reset();
      }).catch(() => {});
    }, { rootMargin: "700px 0px" });
    early.observe(el);
    const resized = new ResizeObserver(() => {
      if (!relief) return;
      measure();
      if (!started) rise(0);
    });
    resized.observe(el);

    // A phone may take the graphics memory back: carry on with the flat map.
    const lost = () => {
      if (!relief) return;
      relief = null;
      land();
      setPhase("walking");
    };
    const drawing = canvas.current!;
    drawing.addEventListener("webglcontextlost", lost);

    const io = new IntersectionObserver(([entry]) => {
      // Go back to point 6 while the map is still off screen.
      if (!entry.isIntersecting) reset();
      if (entry.intersectionRatio < 0.5) return;
      io.disconnect();
      started = true;
      reset();
      let climbing = relief ? RISE : 0;
      let start = 0;
      let up = !climbing;
      const step = (now: number) => {
        start ||= now;
        if (!up && !relief) {
          climbing = now - start;
          up = true;
        }
        if (!up) {
          rise((now - start) / climbing);
          if (now - start >= climbing) {
            up = true;
            land();
            setPhase("walking");
          }
        }
        const t = clamp((now - start - climbing - DELAY) / DURATION);
        place(pace(t));
        if (t < 1) frame = requestAnimationFrame(step);
        else {
          setPhase("done");
          const model = relief;
          relief = null;
          model?.dispose();
        }
      };
      frame = requestAnimationFrame(step);
    }, { threshold: [0, 0.5] });
    io.observe(el);
    return () => {
      gone = true;
      drawing.removeEventListener("webglcontextlost", lost);
      relief?.dispose();
      io.disconnect();
      early.disconnect();
      resized.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="wrap">
      <div ref={root} className="stage fit walk" data-phase={phase}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={picture} src="/app/terrain.webp" width={2400} height={1500} loading="lazy" decoding="async"
          alt={ui.alt.walk} />
        <canvas ref={canvas} className="walk-relief" aria-hidden="true" />
        <svg ref={over} className="walk-over" aria-hidden="true">
          {points.map((_, i) => <line key={i} />)}
          <polygon className="walk-fill" />
          <polyline className="walk-line" />
          <polyline className="walk-line walk-path" />
        </svg>
        <div ref={tags} className="walk-tags" aria-hidden="true">
          {marks.map(({ layer, lift }) => {
            const feet = altitude / M_PER_FT + (layer - origin) * LAYER_FT;
            return <span key={layer} data-third={layer % 3 === 0 || lift > 0}><i>{metric ? `${num(feet * M_PER_FT)} m` : `${num(feet)} ft`}</i></span>;
          })}
        </div>
        <div ref={plan} className="walk-plan">
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            <polygon className="walk-fill" points={line} />
            <polyline className="walk-line" points={line} />
          </svg>
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="walk-moving">
            <line className="walk-line walk-path" x1={last[0]} y1={last[1]} x2={first[0]} y2={first[1]} />
            <line ref={steps} className="walk-line walk-path walk-steps" x1={last[0]} y1={last[1]} x2={first[0]} y2={first[1]} />
            <line className="walk-line walk-close" x1={last[0]} y1={last[1]} x2={first[0]} y2={first[1]} />
          </svg>
          <span ref={here} className="walk-here" style={{ ...spot(first), "--turn": `${heading.toFixed(1)}deg` } as React.CSSProperties} aria-hidden="true"><i /></span>
          {points.map((p, i) => (
            <span key={i} className="mark-pin" data-n={i + 1} style={at(p)} aria-hidden="true">{i + 1}</span>
          ))}
          <p className="mark-area" style={at([815, 485])}>
            <b>{metric ? `${num(area)} m²` : `${num(area / M2_PER_ACRE, 2)} ${ui.acres}`}</b>
            {metric ? `${num(area / 10000, 2)} ${ui.hectares}` : `${num(area / M2_PER_FT2)} ${ui.squareFeet}`}
          </p>
          <div className="walk-point" style={at(last)}>
            <dl>
              <dt>{fill(ui.point, { n: 6 })}</dt>
              <dd>38.441652, -96.563718</dd>
              <dd>{ui.altitude} <b>{metric ? `${num(altitude)} m` : `${num(altitude / M_PER_FT)} ft`}</b></dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
