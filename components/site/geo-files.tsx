"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import type { Dict } from "@/lib/i18n/en";
import { useNum, useUi } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/langs";
import { readFiles } from "@/lib/geo/read";
import { GeoError, type Problem, type Shape } from "@/lib/geo/shapes";
import { M2_PER_ACRE, M2_PER_FT2, M_PER_FT, useMetric } from "@/lib/units";

export type GeoText = Dict["geo"];
/** `kind` is the ending of the file name, in small letters. */
export type GeoFile = { name: string; kind: string; shapes: Shape[] };

/** The file opened last. It stays while the visitor goes from one tool to another, and is gone when the page is left. */
let last: GeoFile | undefined;

/** The kinds that are counted by name. Any other ending may be a part of the file's name. */
const known = ["kml", "kmz", "gpx", "geojson", "json", "csv", "txt", "wkt", "shp", "zip"];

/** The file a tool works on. A file can be chosen with <FilePicker> or dropped anywhere on the page. `event` counts every file that opens. */
export function useGeoFile(event?: string) {
  const [file, setFile] = useState(() => last);
  const [problem, setProblem] = useState<Problem>();
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const open = useRef<(files: File[]) => void>(() => {});

  useEffect(() => {
    let turn = 0;
    open.current = async (files) => {
      if (!files.length) return;
      const mine = ++turn;
      setBusy(true);
      setProblem(undefined);
      try {
        const shapes = await readFiles(files);
        if (mine !== turn) return;
        // Of the parts of a shapefile, the one that counts gives the name.
        const main = files.find((f) => /\.shp$/i.test(f.name)) ?? files[0];
        last = { name: main.name.replace(/\.[^.]{1,8}$/, ""), kind: main.name.split(".").pop()!.toLowerCase(), shapes };
        setFile(last);
        if (event) track(event, { category: "tool", label: known.includes(last.kind) ? last.kind : "other" });
      } catch (error) {
        if (mine !== turn) return;
        const problem = error instanceof GeoError ? error.problem : "broken";
        setProblem(problem);
        track("map_file_error", { category: "tool", label: problem });
      }
      if (mine === turn) setBusy(false);
    };
    const holds = (e: DragEvent) => e.dataTransfer?.types.includes("Files");
    const drag = (e: DragEvent) => {
      if (!holds(e)) return;
      e.preventDefault();
      setOver(true);
    };
    const leave = (e: DragEvent) => { if (!e.relatedTarget) setOver(false); };
    const drop = (e: DragEvent) => {
      if (!holds(e)) return;
      e.preventDefault();
      setOver(false);
      open.current([...(e.dataTransfer?.files ?? [])]);
    };
    window.addEventListener("dragover", drag);
    window.addEventListener("dragleave", leave);
    window.addEventListener("drop", drop);
    return () => {
      turn = -1;
      window.removeEventListener("dragover", drag);
      window.removeEventListener("dragleave", leave);
      window.removeEventListener("drop", drop);
    };
  }, [event]);

  return { file, problem, busy, over, open: (files: File[]) => open.current(files), clear: () => { last = undefined; setFile(undefined); setProblem(undefined); } };
}

/** A button that opens files. It accepts every kind: phones gray out map files when a page asks for them by name. */
export function FilePicker({ onFiles, className, children }: { onFiles: (files: File[]) => void; className: string; children: React.ReactNode }) {
  return (
    <label className={`file-picker ${className}`}>
      <input suppressHydrationWarning type="file" multiple className="sr-only" onChange={(e) => {
        onFiles([...(e.target.files ?? [])]);
        e.target.value = "";
      }} />
      {children}
    </label>
  );
}

export function Problems({ t, problem }: { t: GeoText; problem?: Problem }) {
  return <p role="alert" className="geo-problem">{problem && t.errors[problem]}</p>;
}

/** Writes areas and lengths in the units of the visitor's country, with as many decimals as their size deserves. */
export function useSizes() {
  const metric = useMetric();
  const num = useNum();
  const ui = useUi();
  return useMemo(() => ({
    area: (m2: number) => {
      if (m2 >= 1e9) return metric ? `${num(m2 / 1e6)} km²` : `${num(m2 / 2589988.110336)} mi²`;
      const large = metric ? m2 / 1e4 : m2 / M2_PER_ACRE;
      if (large >= (metric ? 1 : 0.25)) return `${num(large, large < 1000 ? 2 : 0)} ${metric ? ui.hectares : ui.acres}`;
      const small = metric ? m2 : m2 / M2_PER_FT2;
      return `${num(small, small < 100 ? 1 : 0)} ${metric ? "m²" : "ft²"}`;
    },
    length: (m: number) => {
      const [small, large] = metric ? [m, m / 1000] : [m / M_PER_FT, m / 1609.344];
      if (large >= (metric ? 10 : 2)) return `${num(large, large < 100 ? 2 : 0)} ${metric ? "km" : "mi"}`;
      return `${num(small, small < 100 ? 1 : 0)} ${metric ? "m" : "ft"}`;
    },
  }), [metric, num, ui]);
}

export const nameOf = (t: GeoText, s: Shape, i: number) => s.name || fill(t.shape, { n: i + 1 });

/** Hands a file to the browser to save. Nothing leaves the device. */
export function save({ name, blob }: { name: string; blob: Blob }) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
