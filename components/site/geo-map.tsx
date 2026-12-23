"use client";

import { useEffect, useRef } from "react";
import { MapView } from "@/lib/geo/map";
import { distance, sizeOf } from "@/lib/geo/measure";
import type { Shape } from "@/lib/geo/shapes";
import { nameOf, useSizes, type GeoText } from "./geo-files";

/** `go` moves the map to the shape; a shape pressed on the map itself is in view already. */
export type Picked = { index: number; go: boolean };

type Props = {
  t: GeoText;
  shapes: Shape[];
  /** Loads the map of OpenStreetMap below the shapes. */
  online: boolean;
  picked?: Picked;
  onPick?: (picked?: Picked) => void;
  onOnline?: (online: boolean) => void;
  /** A picture only: it cannot be moved. */
  still?: boolean;
  children?: React.ReactNode;
};

function Control({ label, path, onClick }: { label: string; path: string; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
    </button>
  );
}

export function GeoMap({ t, shapes, online, picked, onPick, onOnline, still = false, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const map = useRef<MapView>(null);
  const sizes = useSizes();

  useEffect(() => {
    const el = root.current!;
    const view = new MapView(el, still);
    // The buttons stand on the right, on small maps in a row along the top. The list lies on the map on wide screens and below it on phones.
    view.cover = () => {
      const list = el.parentElement?.querySelector(".geo-panel")?.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      const buttons = el.querySelector(".geo-controls")?.getBoundingClientRect();
      const row = buttons && buttons.width > buttons.height;
      return [row ? 58 : 0, buttons && !row ? 58 : 0, still ? 0 : 20, list && list.top < box.bottom - 20 ? list.right - box.left : 0];
    };
    map.current = view;
    return () => view.destroy();
  }, [still]);

  useEffect(() => {
    const view = map.current!;
    view.text = (i) => {
      const { kind, area, length } = sizeOf(shapes[i]);
      return { name: shapes[i].name || (kind === "point" ? nameOf(t, shapes[i], i) : ""), size: kind === "area" ? sizes.area(area) : kind === "line" ? sizes.length(length) : "" };
    };
    view.side = (a, b) => sizes.length(distance(a, b));
    view.draw();
  }, [t, shapes, sizes, still]);

  useEffect(() => map.current!.set(shapes), [shapes, still]);
  useEffect(() => map.current!.setOnline(online), [online, still]);
  useEffect(() => map.current!.pick(picked?.index, picked?.go ?? false), [picked, still]);
  useEffect(() => { map.current!.onPick = (index) => onPick?.(index === undefined ? undefined : { index, go: false }); }, [onPick, still]);

  return (
    <div ref={root} className="geo-map" data-still={still} {...(!still && { tabIndex: 0, role: "application", "aria-label": t.map })}>
      <div data-tiles aria-hidden="true" />
      <canvas aria-hidden="true" />
      {!still && (
        <div className="geo-controls">
          <Control label={t.zoomIn} path="M9 3v12M3 9h12" onClick={() => map.current?.zoom(1)} />
          <Control label={t.zoomOut} path="M3 9h12" onClick={() => map.current?.zoom(-1)} />
          <Control label={t.all} path="M2.500 6V2.500H6M12 2.500h3.500V6M15.500 12v3.500H12M6 15.500H2.500V12" onClick={() => { onPick?.(undefined); map.current?.fit(undefined, true); }} />
          {onOnline && <button type="button" className="geo-switch" aria-pressed={online} onClick={() => onOnline(!online)}>{t.map}</button>}
        </div>
      )}
      {online && <p className="geo-source"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a></p>}
      {children}
    </div>
  );
}
