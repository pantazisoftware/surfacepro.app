import type { LucideIcon } from "lucide-react";
import { FileText, Folder, Globe, Infinity as Unlimited, Link2, PencilLine, Radar, Save, ScanLine, Shapes, Spline, Waypoints } from "lucide-react";
import { dict, facts } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/langs";
import { limits } from "@/lib/site";

/** One for each feature, in the order of the texts. */
const freeIcons = [ScanLine, Radar, Waypoints, Save];
const proIcons = [Spline, Unlimited, FileText, Globe, Shapes, PencilLine, Folder, Link2];

/** A pond. The same shore is traced in both cards, once with each plan's points. */
const shore = (turn: number): [number, number] => {
  const a = turn * Math.PI * 2;
  const r = 1 + 0.13 * Math.sin(2 * a + 0.9) + 0.11 * Math.sin(3 * a + 2.4) + 0.12 * Math.cos(5 * a + 0.7) + 0.05 * Math.sin(8 * a + 1.2);
  return [150 * r * Math.cos(a), 72 * r * Math.sin(a)];
};
const trace = (count: number) => Array.from({ length: count }, (_, i) => shore(i / count).map((v) => +v.toFixed(1)) as [number, number]);
const edge = trace(180);
const water = edge.map((p) => p.join(",")).join(" ");
const [xs, ys] = [edge.map(([x]) => x), edge.map(([, y]) => y)];
const [left, top] = [Math.min(...xs) - 9, Math.min(...ys) - 9];
const frame = [left, top, Math.max(...xs) + 9 - left, Math.max(...ys) + 9 - top].map((v) => v.toFixed(1)).join(" ");

function Pond({ points, label }: { points: number; label: string }) {
  const spots = trace(points);
  const few = points < 20;
  return (
    <svg viewBox={frame} className="plan-pond" role="img" aria-label={label}>
      <polygon className="pond-water" points={water} />
      <polygon className="pond-line" points={spots.map((p) => p.join(",")).join(" ")} />
      {spots.map(([x, y], i) => <circle key={i} className="pond-point" cx={x} cy={y} r={few ? 5.5 : 2.4} strokeWidth={few ? 2 : 0} />)}
    </svg>
  );
}

function Features({ icons, list }: { icons: LucideIcon[]; list: { name: string; why: string }[] }) {
  return (
    <ul className="plan-features">
      {list.map(({ name, why }, i) => {
        const Icon = icons[i];
        return (
          <li key={name}>
            <span><Icon size={21} strokeWidth={1.9} aria-hidden="true" /></span>
            <div><h4>{facts(name)}</h4><p>{why}</p></div>
          </li>
        );
      })}
    </ul>
  );
}

export function Compare({ lang }: { lang: Lang }) {
  const t = dict(lang).plans;
  return (
    <div className="wrap plans">
      <div className="plan-card">
        <h3>{t.free}</h3>
        <p className="plan-line">{t.freeLine}</p>
        <Pond points={limits.freePoints} label={facts(t.pondFew)} />
        <Features icons={freeIcons} list={t.freeList} />
      </div>
      <div className="plan-card plan-pro dark">
        <h3>{t.pro}</h3>
        <p className="plan-line">{t.proLine}</p>
        <Pond points={limits.proPoints} label={facts(t.pondMany)} />
        <Features icons={proIcons} list={t.proList} />
      </div>
    </div>
  );
}
