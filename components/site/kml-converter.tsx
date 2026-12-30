"use client";

import { useState } from "react";
import { track } from "@/lib/analytics";
import { useNum, useUi } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/langs";
import { countPoints } from "@/lib/geo/shapes";
import { formats, write, type Format } from "@/lib/geo/write";
import { FilePicker, Problems, save, useGeoFile, type GeoText } from "./geo-files";
import { GeoMap } from "./geo-map";

/** One file in, any other format out. All of it happens in the browser. */
export function KmlConverter({ t }: { t: GeoText }) {
  const ui = useUi();
  const num = useNum();
  const { file, problem, busy, over, open } = useGeoFile();
  const [chosen, setFormat] = useState<Format>();
  // KML until the visitor chooses, or the most wanted format when the file is a KML already.
  const format = chosen ?? (file && ["kml", "kmz"].includes(file.kind) ? "shp" : "kml");
  const label = formats.find((f) => f.id === format)!.label;
  const download = async () => {
    if (!file) return;
    save(await write(format, file.shapes, file.name));
    track("kml_converter_download", { category: "tool", label: format });
  };
  return (
    <>
      <form suppressHydrationWarning className="tool-box" onSubmit={(e) => e.preventDefault()} aria-busy={busy}>
        <div className="geo-drop" data-over={over} data-open={!!file}>
          {file ? <GeoMap t={t} shapes={file.shapes} online={false} still /> : (
            <div className="geo-pill">
              <FilePicker className="btn-tool" onFiles={open}>{busy ? t.reading : t.open}</FilePicker>
              <p>{t.drop}</p>
            </div>
          )}
        </div>
        {file && (
          <div className="geo-file">
            <p><b title={file.name}>{file.name}</b><span>{t.shapes}: {num(file.shapes.length)}</span><span>{ui.points}: {num(file.shapes.reduce((sum, s) => sum + countPoints(s), 0))}</span></p>
            <FilePicker className="link" onFiles={open}>{t.another}</FilePicker>
          </div>
        )}
        <Problems t={t} problem={problem} />
        <fieldset className="mt-6">
          <legend className="field-label">{t.to}</legend>
          <div className="format-grid">
            {formats.map((f) => (
              <button key={f.id} type="button" aria-pressed={f.id === format} onClick={() => setFormat(f.id)}>{f.label}</button>
            ))}
          </div>
        </fieldset>
        <button type="button" className="btn-tool btn-wide mt-6" disabled={!file} onClick={download}>{fill(t.download, { format: label })}</button>
      </form>
      <p className="geo-note">{t.stays}</p>
    </>
  );
}
