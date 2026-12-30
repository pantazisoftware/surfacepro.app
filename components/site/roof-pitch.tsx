"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTrackUse } from "@/lib/analytics";
import { fill, readNumber } from "@/lib/i18n/langs";
import type { PitchText } from "@/lib/i18n/pitch.en";
import { ROOF_FOOTPRINT_FT2, ROOF_RUN_FT } from "@/lib/roof";
import { M2_PER_FT2, M_PER_FT, useMetric } from "@/lib/units";

type Props = { t: PitchText; locale: string };

const box = "rounded-[28px] bg-white p-6 text-left text-ink shadow-[0_24px_70px_-24px_rgb(0_0_0/0.18),0_0_0_1px_rgb(0_0_0/0.05)] sm:p-9";
const ink = "#1d1d1f";
const gray = "#6e6e73";
const blue = "#007aff";

/** Pitches on offer: x/12 where roofs are measured in feet, degrees everywhere else. 0 is flat. */
const twelfths = [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const degrees = [0, 10, 15, 20, 25, 30, 35, 40, 45];
/** Rise for one unit of run. */
const steepness = (pitch: number, metric: boolean) => (metric ? Math.tan((pitch * Math.PI) / 180) : pitch / 12);
const pitchName = (steep: number, metric: boolean) => (metric ? `${Math.round((Math.atan(steep) * 180) / Math.PI)}°` : `${Math.round(steep * 12)}/12`);

/** Follows a value like a weight on a spring that never overshoots. A new value on the way keeps the speed. */
function useGlide(target: number) {
  const [value, setValue] = useState(target);
  const motion = useRef({ at: target, speed: 0 });
  useEffect(() => {
    const m = motion.current;
    if (m.at === target) return;
    const jump = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pull = 11;
    let last = 0;
    let frame = requestAnimationFrame(function step(now) {
      const dt = last ? Math.min((now - last) / 1000, 0.06) : 1 / 60;
      last = now;
      const off = m.at - target;
      const push = m.speed + pull * off;
      const fade = Math.exp(-pull * dt);
      m.at = target + (off + push * dt) * fade;
      m.speed = (m.speed - pull * push * dt) * fade;
      if (jump || (Math.abs(m.at - target) < 2e-4 && Math.abs(m.speed) < 2e-3)) Object.assign(m, { at: target, speed: 0 });
      else frame = requestAnimationFrame(step);
      setValue(m.at);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

function Name({ x = 0, y, children }: { x?: number; y: number; children: string }) {
  return <text x={x} y={y} fill={gray} textAnchor={x ? "middle" : undefined} className="text-[36px] font-medium sm:text-[28px]" style={{ letterSpacing: "calc(-0.006em + var(--sf-text))" }}>{children}</text>;
}

/** A small name over a large value. `y` is the line the value stands on. */
function Size({ x, y, name, value, color = ink, anchor = "middle" }: { x: number; y: number; name: string; value: string; color?: string; anchor?: "middle" | "start" }) {
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} textAnchor={anchor}>
      <Name y={-50}>{name}</Name>
      <text fill={color} className="text-[48px] font-semibold sm:text-[44px]" style={{ letterSpacing: "calc(-0.018em + var(--sf-title))" }}>{value}</text>
    </g>
  );
}

/** Half the width of the house and the tallest roof on offer (45°), in units of the drawing. */
const RUN = 470;
const ABOVE = 118;
const BELOW = 150;

/** The house cut across its ridge. Width and height share one scale, so the angle is the real one. */
function CrossSection({ steep, label, name, size, t }: { steep: number; label: string; name: string; size: (ft: number) => string; t: PitchText }) {
  const id = useId();
  const top = -RUN * steep;
  const long = Math.hypot(1, steep);
  const [sin, cos] = [steep / long, 1 / long];
  const eave = RUN;

  // The pitch sits in the corner at the gutter, as close to it as there is room between the two lines; the arc follows it.
  const [cap, under, over] = [27, 14, 19 / cos];
  const spare = Math.min(18, Math.max(0, (steep - 0.18) * 110));
  const away = Math.max(136, (cap + under + over + spare) / Math.max(steep, 0.12));
  const stand = -(away * steep - over + under - cap) / 2;
  const arc = away - 18;
  const seen = Math.min(1, Math.max(0, (steep - 0.11) / 0.05));

  // The picture stays centered while the roof grows.
  const ground = ABOVE + RUN - (RUN + top) / 2;
  return (
    <svg viewBox={`0 0 1000 ${ABOVE + RUN + BELOW}`} className="mx-auto block w-full max-w-[640px] overflow-visible" role="img" aria-label={label}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2={BELOW}>
          <stop stopColor="#c7c7cc" />
          <stop offset="1" stopColor="#c7c7cc" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={`translate(500 ${ground.toFixed(2)})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${-RUN + 54} 0V${BELOW}M${RUN - 54} 0V${BELOW}`} stroke={`url(#${id})`} strokeWidth="5" />
        <path d={`M0 0H${eave}L0 ${top.toFixed(2)}Z`} fill={blue} fillOpacity="0.08" />
        <path d={`M${-eave} 0H${eave}`} stroke="#c7c7cc" strokeWidth="4" />
        <path d={`M0 0H${eave}`} stroke="#86868b" strokeWidth="4" />
        <path d={`M0 0V${top.toFixed(2)}`} stroke="#86868b" strokeWidth="5" strokeDasharray="0.1 12" />
        <g opacity={seen}>
          <path d={`M${(eave - arc).toFixed(2)} 0A${arc.toFixed(2)} ${arc.toFixed(2)} 0 0 1 ${(eave - arc * cos).toFixed(2)} ${(-arc * sin).toFixed(2)}`} stroke={ink} strokeWidth="4" />
          <text x={(eave - away).toFixed(2)} y={stand.toFixed(2)} textAnchor="end" fill={ink} className="text-[38px] font-semibold sm:text-[36px]" style={{ letterSpacing: "calc(-0.01em + var(--sf-title))" }}>{name}</text>
        </g>
        <path d={`M${-eave} 0L0 ${top.toFixed(2)}`} stroke="#aeaeb2" strokeWidth="12" />
        <path d={`M0 ${top.toFixed(2)}L${eave} 0`} stroke={blue} strokeWidth="12" />
        <Size x={0} y={top - 36} name={t.rise} value={size(ROOF_RUN_FT * steep)} />
        <Size x={RUN * 0.4 + 34 * sin} y={top * 0.6 - 34 * cos} name={t.slope} value={size(ROOF_RUN_FT * long)} color="#0058b8" anchor="start" />
        <Size x={RUN / 2} y={104} name={t.run} value={size(ROOF_RUN_FT)} />
        <Name x={-RUN / 2} y={54}>{t.house}</Name>
      </g>
    </svg>
  );
}

/** Label, control and hint share their rows with the field next to them, so both controls line up when a label takes two lines. */
function Row({ label, hint, children }: { label: string; hint: string; children: React.ReactNode }) {
  return (
    <label className="row-span-3 grid min-w-0 grid-rows-subgrid">
      <span className="field-label self-end">{label}</span>
      {children}
      <span className="mt-2 text-[0.8rem] leading-[1.35] text-soft sm:text-[0.84rem]" style={{ letterSpacing: "calc(-0.006em + var(--sf-text) * 0.6)" }}>{hint}</span>
    </label>
  );
}

function Pitch({ t, locale, metric }: Props & { metric: boolean }) {
  const used = useTrackUse("roof_calculator_use");
  const [areaUnit, perFt2] = metric ? ["m²", M2_PER_FT2] : ["ft²", 1];
  const num = (v: number, digits = 0) => v.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const size = (ft: number) => (metric ? `${num(ft * M_PER_FT, ft ? 2 : 0)}\u00a0m` : `${num(ft, ft ? 1 : 0)}\u00a0ft`);

  const [typed, setTyped] = useState(`${Math.round(ROOF_FOOTPRINT_FT2 * perFt2)}`);
  const [pitch, setPitch] = useState(metric ? 30 : 6);
  const foot = readNumber(typed, locale);
  const chosen = steepness(pitch, metric);
  const steep = useGlide(chosen);

  const digits = foot && foot < 100 ? 1 : 0;
  const area = (v: number) => `${num(v, digits)}\u00a0${areaUnit}`;
  /** Everything the calculator says at one steepness. */
  const result = (at: number) => {
    const factor = Math.hypot(1, at);
    return {
      total: area(foot * factor),
      added: fill(t.added, { area: `+${area(foot * (factor - 1))}` }),
      factor: `×\u00a0${num(factor, 3)}`,
      squares: metric ? "" : fill(t.squares, { squares: num((foot * factor) / 100, 1) }),
    };
  };
  const [now, end] = [result(steep), result(chosen)];
  const nameOf = (value: number) => (value ? pitchName(steepness(value, metric), metric) : t.flat);

  return (
    <div className="wrap grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <CrossSection
        steep={steep}
        name={pitchName(steep, metric)}
        size={size}
        t={t}
        label={fill(t.drawing, { pitch: nameOf(pitch), run: size(ROOF_RUN_FT), rise: size(ROOF_RUN_FT * chosen), slope: size(ROOF_RUN_FT * Math.hypot(1, chosen)) })}
      />
      {/* suppressHydrationWarning: Chrome on iPhone writes __gcruniqueid onto forms and fields before React starts. */}
      <form suppressHydrationWarning className={`${box} mx-auto w-full max-w-[640px]`} onChange={used} onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-x-3">
          <Row label={`${t.footprint} (${areaUnit})`} hint={t.footprintFrom}>
            <input suppressHydrationWarning className="input" inputMode="decimal" autoComplete="off" maxLength={12} value={typed} onChange={(e) => setTyped(e.target.value)} />
          </Row>
          <Row label={t.pitch} hint={t.pitchFrom}>
            <select suppressHydrationWarning className="input" value={pitch} onChange={(e) => setPitch(Number(e.target.value))}>
              {(metric ? degrees : twelfths).map((value) => <option key={value} value={value}>{nameOf(value)}</option>)}
            </select>
          </Row>
        </div>
        {/* The numbers run along with the drawing; screen readers get the final ones, once. */}
        <output className="sr-only" aria-live="polite">{`${t.area}: ${end.total}. ${end.added}, ${end.factor}.${end.squares && ` ${end.squares}.`}`}</output>
        <div className="mt-6 border-t border-line pt-5" style={{ containerType: "inline-size" }} aria-hidden="true">
          <span className="field-label !mb-0">{t.area}</span>
          <span className="mt-1 block whitespace-nowrap font-semibold leading-[1.05] tracking-[calc(-0.02em+var(--sf-title))]" style={{ fontSize: `min(clamp(2.7rem, 7vw, 4rem), calc(100cqw / ${(now.total.length * 0.58).toFixed(2)}))` }}>{now.total}</span>
          <span className="mt-3 flex flex-wrap gap-x-[0.6em] text-soft max-sm:text-[0.9375rem]"><span>{now.added}</span><span>{now.factor}</span></span>
          {now.squares && <span className="mt-1 block text-soft max-sm:text-[0.9375rem]">{now.squares}</span>}
        </div>
      </form>
    </div>
  );
}

/**
 * The sample house cut across its ridge, next to a calculator for the real roof area. Both read one pitch, so they always agree.
 * The footprint and the run come from the house in the report on the same page; everything else is computed from them.
 */
export function RoofPitch(props: Props) {
  const metric = useMetric();
  // Each system has its own pitches and numbers, so a change of units starts over instead of converting.
  return <Pitch key={metric ? "metric" : "imperial"} metric={metric} {...props} />;
}
