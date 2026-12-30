"use client";

import { useState } from "react";
import { useTrackUse } from "@/lib/analytics";
import { useLang, useUi } from "@/lib/i18n/client";
import { fill, locales, readNumber } from "@/lib/i18n/langs";
import { M2_PER_FT2, useMetric } from "@/lib/units";

/** Texts and numbers in the page's language. `n` reads what was typed, `f` writes a result with at most `d` decimals. */
function useCalc() {
  const lang = useLang();
  const ui = useUi();
  const locale = locales[lang];
  return {
    english: lang === "en",
    ui,
    t: ui.calc,
    n: (s: string) => readNumber(s, locale),
    f: (v: number, d = 0) => v.toLocaleString(locale, { minimumFractionDigits: 0, maximumFractionDigits: d }),
    // Whole, or with both decimals: 1,369.50 and not 1,369.5.
    money: (v: number) => v.toLocaleString(locale, { minimumFractionDigits: Math.round(v * 100) % 100 ? 2 : 0, maximumFractionDigits: 2 }),
    plural: (v: number) => ui.calc.bags[new Intl.PluralRules(locale).select(v) as keyof typeof ui.calc.bags] ?? ui.calc.bags.other,
  };
}

/** The result of a calculator: one large number, and what else is worth knowing under it. */
function Result({ value, children }: { value: string; children: React.ReactNode }) {
  return (
    <output className="mt-6 block border-t border-line pt-5 [container-type:inline-size]" aria-live="polite">
      {/* A long result gets smaller instead of breaking into two lines. */}
      <span className="block whitespace-nowrap font-semibold leading-[1.05] tracking-[calc(-0.02em+var(--sf-title))]" style={{ fontSize: `min(clamp(2.7rem, 7vw, 4rem), calc(100cqw / ${(value.length * 0.56).toFixed(2)}))` }}>{value}</span>
      {children}
    </output>
  );
}

// Chrome on iPhone writes __gcruniqueid onto forms and fields before React starts. suppressHydrationWarning on those accepts it.
function Field({ label, value, onChange, suffix }: { label: string; value: string; onChange: (v: string) => void; suffix?: string }) {
  return (
    <label className="block min-w-0">
      <span className="field-label">{label}{suffix ? ` (${suffix})` : ""}</span>
      <input suppressHydrationWarning className="input" inputMode="decimal" autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="block min-w-0">
      <span className="field-label">{label}</span>
      <select suppressHydrationWarning className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

const box = "rounded-[28px] bg-white p-6 text-left text-ink shadow-[0_24px_70px_-24px_rgb(0_0_0/0.18),0_0_0_1px_rgb(0_0_0/0.05)] sm:p-9";

/* ------------------------------------------------------------------ Rooms */

type Room = { id: number; l: string; w: string };
type LengthUnit = "ft" | "in" | "yd" | "m" | "cm" | "km" | "mi";
const toFt: Record<LengthUnit, number> = { ft: 1, in: 1 / 12, yd: 3, m: 3.280839895, cm: 0.03280839895, km: 3280.839895, mi: 5280 };

const isMetric: Record<LengthUnit, boolean> = { ft: false, in: false, yd: false, mi: false, m: true, cm: true, km: true };

export function SquareFootageCalculator() {
  const used = useTrackUse("square_footage_calculator_use");
  const { english, ui, t, n, f, money } = useCalc();
  // Until the visitor types, the example follows the units of their country.
  const metric = useMetric();
  const [chosen, setUnit] = useState<LengthUnit>();
  const unit = chosen ?? (metric ? "m" : "ft");
  const units: LengthUnit[] = english ? ["ft", "in", "yd", "m"] : ["m", "cm", "ft", "in", "yd"];
  const [edited, setRooms] = useState<Room[]>();
  const rooms = edited ?? [metric ? { id: 1, l: "5", w: "6" } : { id: 1, l: "16", w: "20" }];
  const [waste, setWaste] = useState("10");
  const [price, setPrice] = useState("");
  const k = toFt[unit];
  const area = rooms.reduce((sum, r) => sum + n(r.l) * k * n(r.w) * k, 0);
  const order = Math.ceil(+(area * (english ? 1 : M2_PER_FT2) * (1 + n(waste) / 100)).toFixed(6));
  const u = english ? "ft²" : "m²";
  const [ft2, m2, yd2] = [`${f(area, 1)} ft²`, `${f(area * M2_PER_FT2, 1)} m²`, `${f(area / 9, 1)}`];
  // The other system appears only for those who measure in it.
  const yards = `${yd2} ${ui.squareYards}`;
  const also = english ? (metric || isMetric[unit] ? fill(t.two, { a: m2, b: yards }) : yards) : isMetric[unit] ? null : ft2;
  const sum = money(order * n(price));
  const cost = english && !metric ? `$${sum}` : fill(t.total, { cost: sum });
  const set = (id: number, patch: Partial<Room>) => setRooms(rooms.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  return (
    <form suppressHydrationWarning className={box} onChange={used} onSubmit={(e) => e.preventDefault()}>
      <Select label={t.measuredIn} value={unit} onChange={(v) => setUnit(v as LengthUnit)} options={units.map((v) => [v, t.units[v]])} />
      <div className="mt-5 space-y-4">
        {rooms.map((r, i) => (
          <fieldset key={r.id} className="grid grid-cols-[1fr_1fr_44px] items-end gap-3">
            <legend className="sr-only">{fill(t.room, { n: i + 1 })}</legend>
            <Field label={rooms.length > 1 ? fill(t.roomLength, { n: i + 1 }) : t.length} value={r.l} onChange={(l) => set(r.id, { l })} />
            <Field label={t.width} value={r.w} onChange={(w) => set(r.id, { w })} />
            <button type="button" aria-label={fill(t.remove, { n: i + 1 })} disabled={rooms.length === 1} onClick={() => setRooms(rooms.filter((x) => x.id !== r.id))} className="grid h-[50px] place-items-center rounded-lg hover:bg-mist disabled:opacity-25">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M4 4l10 10M14 4 4 14" /></svg>
            </button>
          </fieldset>
        ))}
      </div>
      <button type="button" onClick={() => setRooms([...rooms, { id: Math.max(...rooms.map((r) => r.id)) + 1, l: "", w: "" }])} className="link mt-4 min-h-11">{t.add}</button>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Field label={t.waste} suffix="%" value={waste} onChange={setWaste} />
        <Field label={fill(t.price, { unit: u })} suffix={t.optional} value={price} onChange={setPrice} />
      </div>
      {/* The English page is a square footage calculator, all others are square meter calculators. */}
      <Result value={english ? ft2 : m2}>
        {also && <span className="mt-3 block text-soft">{also}</span>}
        <span className="mt-1 block font-semibold">{fill(n(price) ? t.orderCost : t.order, { amount: `${f(order)} ${u}`, cost })}</span>
      </Result>
    </form>
  );
}

/* ---------------------------------------------------------------- Acreage */

type AreaUnit = "ft2" | "yd2" | "m2" | "ha" | "ac" | "mi2";
const toFt2: Record<AreaUnit, number> = { ft2: 1, yd2: 9, m2: 10.7639104, ha: 107639.104, ac: 43560, mi2: 27878400 };

export function AcreageCalculator() {
  const used = useTrackUse("acreage_calculator_use");
  const { english, ui, t, n, f } = useCalc();
  const [mode, setMode] = useState<"sides" | "area">("sides");
  const metric = useMetric();
  const [sides, setSides] = useState<{ l: string; w: string }>();
  const { l, w } = sides ?? (metric ? { l: "100", w: "80" } : { l: "330", w: "264" });
  const [chosen, setUnit] = useState<LengthUnit>();
  const unit = chosen ?? (metric ? "m" : "ft");
  const units: LengthUnit[] = english ? ["ft", "yd", "m", "mi"] : ["m", "km", "ft", "yd", "mi"];
  const [typed, setA] = useState<string>();
  const a = typed ?? (metric ? "10000" : "43560");
  const [chosenArea, setAUnit] = useState<AreaUnit>();
  const aUnit = chosenArea ?? (metric ? "m2" : "ft2");
  const areaUnits: AreaUnit[] = english ? ["ft2", "yd2", "m2", "ha", "mi2"] : ["m2", "ac", "ft2", "yd2", "mi2"];
  const ft2 = mode === "sides" ? n(l) * n(w) * toFt[unit] ** 2 : n(a) * toFt2[aUnit];
  const [acres, hectares] = [ft2 / 43560, ft2 / 107639.104];
  const [inFt, inM] = [`${f(ft2)} ft²`, `${f(ft2 / 10.7639104)} m²`];
  // The other system appears only for those who measure in it.
  const usesMeters = mode === "sides" ? isMetric[unit] : aUnit === "m2" || aUnit === "ha";
  const also = english
    ? metric || usesMeters ? fill(t.three, { a: inFt, b: inM, c: `${f(hectares, 3)} ${ui.hectares}` }) : inFt
    : usesMeters ? inM : fill(t.three, { a: inM, b: `${f(acres, 3)} ${ui.acres}`, c: inFt });

  return (
    <form suppressHydrationWarning className={box} onChange={used} onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-mist p-1" role="group" aria-label={t.know}>
        {([["sides", t.sides], ["area", t.area]] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)} className="min-h-11 rounded-lg font-semibold aria-pressed:bg-white aria-pressed:shadow-sm">{label}</button>
        ))}
      </div>
      {mode === "sides" ? (
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Field label={t.length} value={l} onChange={(v) => setSides({ l: v, w })} />
          <Field label={t.width} value={w} onChange={(v) => setSides({ l, w: v })} />
          <div className="col-span-2"><Select label={t.measuredIn} value={unit} onChange={(v) => setUnit(v as LengthUnit)} options={units.map((v) => [v, t.units[v]])} /></div>
        </div>
      ) : (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Field label={t.area} value={a} onChange={setA} />
          <Select label={t.unit} value={aUnit} onChange={(v) => setAUnit(v as AreaUnit)} options={areaUnits.map((v) => [v, t.units[v]])} />
        </div>
      )}
      {/* The English page answers in acres, all others in hectares. */}
      <Result value={english ? `${f(acres, acres < 10 ? 3 : 2)} ${ui.acres}` : `${f(hectares, hectares < 10 ? 3 : 2)} ${ui.hectares}`}>
        <span className="mt-3 block text-soft">{also}</span>
      </Result>
    </form>
  );
}

/* ------------------------------------------------------------------- Lawn */

export function LawnCalculator() {
  const used = useTrackUse("lawn_calculator_use");
  const { ui, t, n, f, plural } = useCalc();
  const metric = useMetric();
  const u = metric ? "m²" : "ft²";
  const [typedArea, setArea] = useState<string>();
  const area = typedArea ?? (metric ? "700" : "7500");
  const [typedCover, setCover] = useState<string>();
  const cover = typedCover ?? (metric ? "400" : "5000");
  const bags = n(cover) ? Math.ceil(n(area) / n(cover)) : 0;
  return (
    <form suppressHydrationWarning className={box} onChange={used} onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-2 items-end gap-3">
        <Field label={t.lawnArea} suffix={u} value={area} onChange={setArea} />
        <Field label={t.covers} suffix={u} value={cover} onChange={setCover} />
      </div>
      <Result value={`${f(bags)} ${plural(bags)}`}>
        <span className="mt-3 block text-soft">{fill(t.two, metric ? { a: `${f(n(area))} ${ui.squareMeters}`, b: `${f(n(area) / 10000, 3)} ${ui.hectares}` } : { a: fill(t.thousand, { n: f(n(area) / 1000, 1) }), b: `${f(n(area) / 43560, 2)} ${ui.acres}` })}</span>
      </Result>
    </form>
  );
}
