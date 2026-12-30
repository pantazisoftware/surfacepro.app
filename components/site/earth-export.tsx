"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { track } from "@/lib/analytics";
import { useUi } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/langs";
import { readText } from "@/lib/geo/read";
import { allPoints, GeoError, openRing, type Problem, type Shape } from "@/lib/geo/shapes";
import { write, type Format } from "@/lib/geo/write";
import { FilePicker, save, useGeoFile, type GeoText } from "./geo-files";
import { GeoMap } from "./geo-map";

/** A field with eight corners, so the tool shows at once what it makes. */
const example = `43.61852, -93.38214
43.61894, -93.37954
43.61825, -93.37703
43.61648, -93.37641
43.61531, -93.37892
43.61605, -93.38068
43.61562, -93.38222
43.61706, -93.38155`;
const colors = ["#0071e3", "#34c759", "#ff9f0a", "#ff3b30", "#af52de", "#ffd60a"];
type Kind = "areas" | "lines" | "points";

/** Single points, as a table or a list of coordinates gives them, joined to an area or a line. */
function connect(shapes: Shape[], kind: Kind, name: string): Shape[] {
  if (shapes.some((s) => s.lines.length || s.areas.length)) return shapes;
  if (kind === "points") return shapes.flatMap((s) => s.points.map((p, i) => ({ ...s, name: s.name || `${name} ${i + 1}`.trim(), points: [p] })));
  const points = shapes.flatMap(allPoints);
  if (!points.length) return [];
  const ring = openRing(points);
  if (kind === "areas" && ring.length > 2) return [{ name, points: [], lines: [], areas: [[ring]] }];
  return points.length > 1 ? [{ name, points: [], lines: [points], areas: [] }] : [{ name, points, lines: [], areas: [] }];
}

/** Makes a file for Google Earth out of coordinates or another kind of map file. */
export function EarthExport({ t }: { t: GeoText }) {
  const ui = useUi();
  const { file, problem, busy, over, open, clear } = useGeoFile();
  const [typed, setTyped] = useState<string>();
  const [lonFirst, setLonFirst] = useState(false);
  const [named, setName] = useState<string>();
  const [color, setColor] = useState(colors[0]);
  const [kind, setKind] = useState<Kind>("areas");
  const text = useDeferredValue(typed ?? example);
  const name = named ?? file?.name ?? t.field;

  const read = useMemo((): { shapes: Shape[]; problem?: Problem } => {
    if (file) return { shapes: file.shapes };
    if (!text.trim()) return { shapes: [] };
    try {
      return { shapes: readText(text, lonFirst) };
    } catch (error) {
      return { shapes: [], problem: error instanceof GeoError ? error.problem : "broken" };
    }
  }, [file, text, lonFirst]);
  const loose = !read.shapes.some((s) => s.lines.length || s.areas.length);
  const shapes = useMemo(() => connect(read.shapes, kind, name).map((s) => ({ ...s, color })), [read, kind, name, color]);
  const download = async (format: Format) => {
    save(await write(format, shapes, name || "map", { color }));
    track("earth_export_download", { category: "tool", label: format });
  };
  // Coordinates that cannot be read get a sentence of their own: the one for files would not fit.
  const wrong = !file && read.problem;

  return (
    <div className="wrap">
      <form suppressHydrationWarning className="tool-box tool-split" onSubmit={(e) => e.preventDefault()} aria-busy={busy} data-over={over}>
        <div className="tool-fields">
          {file ? (
            <div className="geo-file">
              <p><b title={file.name}>{file.name}</b><span>{t.shapes}: {file.shapes.length}</span></p>
              <button type="button" className="link" onClick={() => { clear(); setName(undefined); }}>{t.remove}</button>
            </div>
          ) : (
            <div>
              <label className="block">
                <span className="field-label">{lonFirst ? t.lonLat : t.latLon}</span>
                <textarea suppressHydrationWarning className="input tool-text" rows={8} spellCheck={false} autoComplete="off" autoCapitalize="off" value={typed ?? example} aria-invalid={!!wrong} onChange={(e) => setTyped(e.target.value)} />
              </label>
              <div className="tool-links">
                <button type="button" className="link" onClick={() => setLonFirst(!lonFirst)}>{t.swap}</button>
                <FilePicker className="link" onFiles={open}>{busy ? t.reading : t.open}</FilePicker>
              </div>
            </div>
          )}
          <p role="alert" className="geo-problem">{wrong ? t.errors.coordinates : problem && t.errors[problem]}</p>
          <label className="mt-4 block">
            <span className="field-label">{t.name}</span>
            <input suppressHydrationWarning className="input" autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <div className="tool-pair">
            <fieldset>
              <legend className="field-label">{t.color}</legend>
              <div className="swatches">
                {colors.map((c, i) => <button key={c} type="button" aria-label={fill(t.colorN, { n: i + 1 })} aria-pressed={c === color} onClick={() => setColor(c)} style={{ "--c": c } as React.CSSProperties} />)}
              </div>
            </fieldset>
            <fieldset disabled={!loose}>
              <legend className="field-label">{t.drawAs}</legend>
              <div className="segments">
                {([["areas", ui.area], ["lines", t.line], ["points", ui.points]] as const).map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)}>{label}</button>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="tool-actions">
            {(["kml", "kmz"] as const).map((f, i) => <button key={f} type="button" className={`btn-tool btn-wide ${i ? "btn-quiet" : ""}`} disabled={!shapes.length} onClick={() => download(f)}>{fill(t.download, { format: f.toUpperCase() })}</button>)}
          </div>
        </div>
        {/* The map comes from another site, so it is loaded only for the visitor's own coordinates, not for the example. */}
        <GeoMap t={t} shapes={shapes} online={shapes.length > 0 && (!!file || typed !== undefined)} />
      </form>
      <p className="geo-note">{t.stays}</p>
    </div>
  );
}
