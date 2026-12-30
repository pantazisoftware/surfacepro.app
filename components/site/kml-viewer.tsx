"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNum, useUi } from "@/lib/i18n/client";
import { colorOf } from "@/lib/geo/map";
import { sizeOf } from "@/lib/geo/measure";
import { countPoints, type Shape } from "@/lib/geo/shapes";
import { FilePicker, nameOf, Problems, useGeoFile, useSizes, type GeoFile, type GeoText } from "./geo-files";
import { GeoMap, type Picked } from "./geo-map";
import { LandStill } from "./land-map";

/** A list longer than this would slow the page down. The map still shows everything. */
const MOST = 500;

/** Opens map files and shows what is in them, with the size of every shape. `convert` is the address of the converter. */
export function KmlViewer({ t, convert }: { t: GeoText; convert: string }) {
  const { file, problem, busy, over, open } = useGeoFile("kml_viewer_open");
  return (
    <div className="wrap">
      <div className="geo" data-over={over} data-open={!!file} aria-busy={busy}>
        {file ? <Opened key={file.name + file.shapes.length} t={t} file={file} convert={convert} open={open} /> : (
          <div className="stage fit geo-start">
            <LandStill />
            <div className="geo-pill">
              <FilePicker className="btn-tool" onFiles={open}>{busy ? t.reading : t.open}</FilePicker>
              <p>{t.drop}</p>
            </div>
          </div>
        )}
      </div>
      <Problems t={t} problem={problem} />
      <p className="geo-note">{t.stays}</p>
    </div>
  );
}

function Opened({ t, file, convert, open }: { t: GeoText; file: GeoFile; convert: string; open: (files: File[]) => void }) {
  const ui = useUi();
  const num = useNum();
  const sizes = useSizes();
  const [online, setOnline] = useState(true);
  const [picked, setPicked] = useState<Picked | undefined>(file.shapes.length === 1 ? { index: 0, go: false } : undefined);
  const list = useRef<HTMLUListElement>(null);
  const all = useMemo(() => file.shapes.map(sizeOf), [file]);
  const areas = all.filter((s) => s.kind === "area");
  const total = areas.reduce((sum, s) => sum + s.area, 0);

  // A shape pressed on the map comes into view in the list, without moving the page.
  useEffect(() => {
    const row = picked && list.current?.children[picked.index] as HTMLElement | undefined;
    if (row && list.current) list.current.scrollTo({ top: row.offsetTop - list.current.offsetTop - 8, behavior: "smooth" });
  }, [picked]);

  return (
    <div className="stage geo-view">
      <GeoMap t={t} shapes={file.shapes} online={online} onOnline={setOnline} picked={picked} onPick={setPicked} />
      <aside className="geo-panel">
        <div className="geo-head">
          <h2 title={file.name}>{file.name}</h2>
          <dl>
            {areas.length > 0 && <div><dt>{areas.length > 1 ? t.total : ui.area}</dt><dd>{sizes.area(total)}</dd></div>}
            <div><dt>{t.shapes}</dt><dd>{num(file.shapes.length)}</dd></div>
          </dl>
        </div>
        <ul ref={list} className="geo-list">
          {file.shapes.slice(0, MOST).map((s, i) => {
            const chosen = picked?.index === i;
            const { kind, area, length } = all[i];
            return (
              <li key={i}>
                <button type="button" aria-expanded={chosen} onClick={() => setPicked(chosen ? undefined : { index: i, go: true })}>
                  <i style={{ background: colorOf(s, i) }} data-kind={kind} />
                  <span>{nameOf(t, s, i)}</span>
                  {kind !== "point" && <b>{kind === "area" ? sizes.area(area) : sizes.length(length)}</b>}
                </button>
                {chosen && <Details t={t} shape={s} area={area} length={length} kind={kind} />}
              </li>
            );
          })}
          {file.shapes.length > MOST && <li className="geo-more">+ {num(file.shapes.length - MOST)}</li>}
        </ul>
        <div className="geo-foot">
          <Link href={convert} className="btn-tool">{t.convert}</Link>
          <FilePicker className="link" onFiles={open}>{t.another}</FilePicker>
        </div>
      </aside>
    </div>
  );
}

function Details({ t, shape, kind, area, length }: { t: GeoText; shape: Shape } & ReturnType<typeof sizeOf>) {
  const ui = useUi();
  const num = useNum();
  const sizes = useSizes();
  // Notes often hold a web page. Its words are shown, never the page itself.
  const note = useMemo(() => shape.note && new DOMParser().parseFromString(shape.note.replace(/<(br|\/(p|t[drh]|div|li|h\d))\b[^>]*>/gi, " $&"), "text/html").body.textContent?.replace(/\s+/g, " ").trim().slice(0, 240), [shape]);
  const rows: [string, string][] = kind === "point"
    ? [[t.latLon, `${shape.points[0][1].toFixed(6)}, ${shape.points[0][0].toFixed(6)}`], ...(shape.points[0][2] !== undefined ? [[ui.altitude, sizes.length(shape.points[0][2])] as [string, string]] : [])]
    : [
      ...(kind === "area" ? [[ui.area, sizes.area(area)], [ui.perimeter, sizes.length(length)]] as [string, string][] : [[t.length, sizes.length(length)]] as [string, string][]),
      ...(kind === "line" && area ? [[t.inside, sizes.area(area)] as [string, string]] : []),
      [ui.points, num(countPoints(shape))],
    ];
  return (
    <div className="geo-details">
      <dl>{rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      {note && <p>{note}</p>}
    </div>
  );
}
