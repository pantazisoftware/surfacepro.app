"use client";

import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import { useNum, useUi } from "@/lib/i18n/client";
import { reports } from "@/lib/reports";
import { ROOF_FOOTPRINT_FT2, ROOF_FT_PER_PX, roofLines } from "@/lib/roof";
import { M2_PER_FT2, M_PER_FT, useMetric } from "@/lib/units";
import { AerialPhoto, at, clamp, Facts, H, join, smooth, timeline, useIntro, W, type Spot } from "./aerial";
import { turnOf } from "./report";

type Num = ReturnType<typeof useNum>;

/** The same house as in the report below, so all numbers agree. Its corners are kept in the pixels of the report's picture; here it is this much smaller. */
const SCALE = 720 / 827;
const put = ([x, y]: Spot): Spot => [440 + (x - 107) * SCALE, 1066 + (y - 78) * SCALE];
const FT = ROOF_FT_PER_PX / SCALE;

const { shapes } = reports.roof;
const area = (shape: Spot[]) => Math.abs(shape.reduce((sum, [x, y], i) => {
  const [nx, ny] = shape[(i + 1) % shape.length];
  return sum + x * ny - nx * y;
}, 0)) / 2;

const { plan: outlines, end } = timeline(shapes.map(({ corners }) => corners.map(put)), { pace: 0.4, scale: FT });
const faces = outlines.map((face, i) => ({ ...face, color: shapes[i].color, area: area(face.corners) * FT ** 2 }));
const sides = faces.flatMap((face) => face.sides);
const END = end + 400;

/** Where faces meet, a corner is shown once, with the first face that has it. */
const dots = sides.filter(({ from }, i) => sides.findIndex((side) => String(side.from) === String(from)) === i).map(({ from, start }) => ({ spot: from, start }));

/**
 * A length on every line that is long enough for one, from the moment the line is drawn. It stands in the middle, except on the
 * right, where a hip and a valley run side by side: there one stands higher and the other lower.
 */
const along: Record<number, number> = { 5: 0.26, 8: 0.64 };
const labels = roofLines.flatMap(([a, b], i) => {
  const [from, to] = [put(a), put(b)];
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  if (length < 60) return [];
  const t = along[i] ?? 0.5;
  const spot: Spot = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
  const drawn = sides.filter((side) => [String(side.from), String(side.to)].sort().join() === [String(from), String(to)].sort().join());
  return [{ spot, turn: turnOf(from, to), feet: length * FT, end: Math.min(...drawn.map((side) => side.end)), minor: length < 300 }];
});

const total = { around: sides.reduce((sum, { length }) => sum + length, 0), points: sides.length };

const areaText = (num: Num, ft2: number, metric: boolean) => num(metric ? ft2 * M2_PER_FT2 : ft2);
const lengthText = (num: Num, ft: number, metric: boolean, digits = 0) => num(metric ? ft * M_PER_FT : ft, digits);

/**
 * The background of the roof page: a house from straight above. The camera settles, then every face of the roof is outlined and
 * colored, one after the other, and the pill counts along. Plays once; without motion or scripts the measured roof is simply there.
 */
export function RoofHero({ alt }: { alt: string }) {
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  const root = useRef<HTMLDivElement>(null);
  const unit = useRef(metric);

  useEffect(() => { unit.current = metric; }, [metric]);

  const start = useCallback((el: HTMLDivElement) => {
    const all = <T extends Element>(name: string) => [...el.querySelectorAll<T>(name)];
    const [colors, inner, outer] = [all<SVGGElement>(".roof-face"), all(".roof-side"), all(".roof-line")];
    const [pins, lengths] = [all<HTMLElement>(".aerial-dot"), all<HTMLElement>(".roof-length")];
    const [size, around, points, count] = all("[data-live]").map((node) => node.firstChild as Text);

    return (now: number) => {
      let [walked, placed, closed, inside] = [0, 0, 0, 0];
      faces.forEach((face, i) => {
        const shape: Spot[] = [];
        face.sides.forEach(({ from, to, length, start, end }, k) => {
          if (now < start) return;
          placed += 1;
          const t = clamp((now - start) / (end - start));
          walked += length * t;
          if (!k) shape.push(from);
          shape.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
        });
        const first = face.sides[0].start;
        const done = now >= face.closed;
        colors[i].dataset.on = `${done}`;
        for (const line of [inner[i], outer[i]]) line.setAttribute("points", join(shape));
        inside += face.area * smooth(clamp((now - first) / (face.closed - first)));
        if (done) closed += 1;
      });
      dots.forEach((dot, i) => { pins[i].dataset.on = `${now >= dot.start}`; });
      labels.forEach((label, i) => { lengths[i].dataset.on = `${now >= label.end}`; });
      size.nodeValue = areaText(num, inside, unit.current);
      around.nodeValue = lengthText(num, walked, unit.current);
      points.nodeValue = `${placed}`;
      count.nodeValue = `${closed}`;
      el.dataset.done = `${now >= END}`;
    };
  }, [num]);
  useIntro(root, start, END);

  const facts: [string, string, string?][] = [
    [ui.area, areaText(num, ROOF_FOOTPRINT_FT2, metric), metric ? "m²" : "ft²"],
    [ui.perimeter, lengthText(num, total.around, metric), metric ? "m" : "ft"],
    [ui.points, `${total.points}`],
    [ui.faces, `${faces.length}`],
  ];
  return (
    <div ref={root} className="aerial roof-hero" data-done="true">
      <div className="aerial-view">
        <AerialPhoto name="roof" alt={alt} />
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          {faces.map(({ corners, color }, i) => (
            <g key={i} className="roof-face" data-on="true" style={{ "--c": color } as CSSProperties}>
              <clipPath id={`roof-hero-${i}`}><polygon points={join(corners)} /></clipPath>
              <polygon points={join(corners)} />
              <polyline className="roof-side" clipPath={`url(#roof-hero-${i})`} points={join([...corners, corners[0]])} />
            </g>
          ))}
          {faces.map(({ corners }, i) => <polyline key={i} className="roof-line" points={join([...corners, corners[0]])} />)}
        </svg>
        {dots.map(({ spot }, i) => <span key={i} className="aerial-dot" data-on="true" style={at(spot)} aria-hidden="true" />)}
        {labels.map(({ spot, turn, feet, minor }, i) => (
          <span key={i} className="roof-length" data-on="true" data-minor={minor} style={{ ...at(spot), rotate: `${turn.toFixed(2)}deg` }} aria-hidden="true">
            {lengthText(num, feet, metric, 1)} {metric ? "m" : "ft"}
          </span>
        ))}
      </div>
      <Facts facts={facts} />
    </div>
  );
}
