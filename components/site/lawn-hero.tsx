"use client";

import { useCallback, useEffect, useRef } from "react";
import { useNum, useUi } from "@/lib/i18n/client";
import { M2_PER_FT2, M_PER_FT, useMetric } from "@/lib/units";
import { AerialPhoto, at, clamp, Facts, H, join, smooth, timeline, useIntro, W, type Spot } from "./aerial";

type Num = ReturnType<typeof useNum>;

/** A foot of ground is 4.6 units of the picture. */
const FOOT = 4.6;

/** Corners traced from the picture, on the cut edges of the grass. */
const lawns: Spot[][] = [
  [[455, 1075], [593, 1071], [723, 1082], [845, 1066], [912, 1071], [975, 1100], [960, 1145], [903, 1160], [751, 1158], [643, 1173], [603, 1226], [609, 1320], [595, 1341], [508, 1349], [438, 1326], [424, 1274], [442, 1191], [422, 1110]],
  [[427, 1398], [523, 1380], [603, 1382], [648, 1395], [711, 1423], [774, 1421], [771, 1464], [648, 1463], [472, 1469], [415, 1455], [425, 1424]],
  [[805, 1415], [824, 1407], [849, 1415], [885, 1452], [810, 1467]],
  [[1035, 1261], [1079, 1221], [1167, 1227], [1191, 1269], [1197, 1402], [1182, 1457], [1086, 1472], [1021, 1450], [1035, 1401], [1051, 1365], [1032, 1308]],
];

const size = (shape: Spot[]) => Math.abs(shape.reduce((sum, [x, y], i) => {
  const [nx, ny] = shape[(i + 1) % shape.length];
  return sum + x * ny - nx * y;
}, 0)) / 2 / FOOT ** 2;

const { plan: outlines, end: END } = timeline(lawns, { pace: 0.52, scale: 1 / FOOT });
const plan = outlines.map((lawn) => ({ ...lawn, area: size(lawn.corners) }));

const total = {
  area: plan.reduce((sum, { area }) => sum + area, 0),
  around: plan.flatMap(({ sides }) => sides).reduce((sum, { length }) => sum + length, 0),
  points: plan.reduce((sum, { corners }) => sum + corners.length, 0),
};

const areaText = (num: Num, ft2: number, metric: boolean) => num(metric ? ft2 * M2_PER_FT2 : ft2);
const lengthText = (num: Num, ft: number, metric: boolean) => num(metric ? ft * M_PER_FT : ft);

/**
 * The background of the lawn page: a garden from straight above. The camera settles, every lawn is outlined point by point,
 * and the pill counts along. Plays once; without motion or scripts the measured garden is simply there.
 */
export function LawnHero() {
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  const root = useRef<HTMLDivElement>(null);
  const unit = useRef(metric);

  useEffect(() => { unit.current = metric; }, [metric]);

  const start = useCallback((el: HTMLDivElement) => {
    const groups = [...el.querySelectorAll<SVGGElement>("g")].map((g, i) => ({
      ...plan[i],
      g,
      lines: [...g.querySelectorAll("polyline")],
      pins: [...el.querySelectorAll<HTMLElement>(`.aerial-dot[data-lawn="${i}"]`)],
    }));
    const [area, around, points, count] = [...el.querySelectorAll("[data-live]")].map((node) => node.firstChild as Text);

    return (now: number) => {
      let [walked, placed, closed, inside] = [0, 0, 0, 0];
      for (const lawn of groups) {
        const shape: Spot[] = [];
        lawn.sides.forEach(({ from, to, length, start, end }, i) => {
          const on = now >= start;
          lawn.pins[i].dataset.on = `${on}`;
          if (!on) return;
          placed += 1;
          const t = clamp((now - start) / (end - start));
          walked += length * t;
          if (!i) shape.push(from);
          shape.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
        });
        const done = now >= lawn.closed;
        const first = lawn.sides[0].start;
        lawn.g.dataset.on = `${done}`;
        lawn.lines.forEach((line) => line.setAttribute("points", join(shape)));
        inside += lawn.area * smooth(clamp((now - first) / (lawn.closed - first)));
        if (done) closed += 1;
      }
      area.nodeValue = areaText(num, inside, unit.current);
      around.nodeValue = lengthText(num, walked, unit.current);
      points.nodeValue = `${placed}`;
      count.nodeValue = `${closed}`;
      el.dataset.done = `${now >= END}`;
    };
  }, [num]);
  useIntro(root, start, END);

  const facts: [string, string, string?][] = [
    [ui.area, areaText(num, total.area, metric), metric ? "m²" : "ft²"],
    [ui.perimeter, lengthText(num, total.around, metric), metric ? "m" : "ft"],
    [ui.points, `${total.points}`],
    [ui.lawns, `${plan.length}`],
  ];
  return (
    <div ref={root} className="aerial" data-done="true">
      <div className="aerial-view">
        <AerialPhoto name="lawn" alt={ui.alt.lawnHero} />
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          {plan.map(({ corners }, i) => (
            <g key={i} data-on="true">
              <polygon points={join(corners)} />
              <polyline className="aerial-edge" points={join([...corners, corners[0]])} />
              <polyline points={join([...corners, corners[0]])} />
            </g>
          ))}
        </svg>
        {plan.map(({ corners }, i) => corners.map((corner, k) => (
          <span key={`${i}-${k}`} className="aerial-dot" data-lawn={i} data-on="true" style={at(corner)} aria-hidden="true" />
        )))}
      </div>
      <Facts facts={facts} />
    </div>
  );
}
