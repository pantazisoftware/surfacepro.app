"use client";

import { useEffect, type RefObject } from "react";

export type Spot = [number, number];

/** Both pictures are 1600 x 1660 units, made so that the words and the pill stand clear of what is measured. */
export const W = 1600;
export const H = 1660;

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const join = (shape: Spot[]) => shape.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
export const at = ([x, y]: Spot) => ({ left: `${((x / W) * 100).toFixed(3)}%`, top: `${((y / H) * 100).toFixed(3)}%` });

export type Side = { from: Spot; to: Spot; length: number; start: number; end: number };

/** When each side is drawn, in milliseconds: around one shape, then the next. The pace is that of a steady hand. */
export function timeline(shapes: Spot[][], { arrive = 1500, pace, scale }: { arrive?: number; pace: number; scale: number }) {
  let clock = arrive;
  const plan = shapes.map((corners) => {
    const sides = corners.map((from, i): Side => {
      const to = corners[(i + 1) % corners.length];
      const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
      const start = clock;
      clock += 26 + length * pace;
      return { from, to, length: length * scale, start, end: clock };
    });
    clock += 110;
    return { corners, sides, closed: clock - 110 };
  });
  return { plan, end: clock };
}

/** Plays `draw` once, from 0 to `end`, as soon as the picture is there. Without motion the finished drawing stays. */
export function useIntro(root: RefObject<HTMLDivElement | null>, start: (el: HTMLDivElement) => (now: number) => void, end: number) {
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const draw = start(el);
    draw(0);
    el.dataset.seen = "true";
    let frame = 0;
    let gone = false;
    const photo = el.querySelector("img")!;
    photo.decode().catch(() => {}).then(() => {
      if (gone) return;
      el.dataset.play = "true";
      let from = 0;
      const run = (time: number) => {
        from ||= time;
        draw(time - from);
        if (time - from < end) frame = requestAnimationFrame(run);
      };
      frame = requestAnimationFrame(run);
    });
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
    };
  }, [root, start, end]);
}

/** Wide screens get the lower part of the picture, tall ones all of it. */
export function AerialPhoto({ name, alt }: { name: "lawn" | "roof"; alt: string }) {
  const set = (shape: string, type: string, small: number, large: number) => `/app/${name}-hero-${shape}-${small}.${type} ${small}w, /app/${name}-hero-${shape}-${large}.${type} ${large}w`;
  return (
    <picture>
      <source media="(min-aspect-ratio: 1/1)" type="image/avif" srcSet={set("wide", "avif", 1600, 2880)} sizes="100vw" />
      <source media="(min-aspect-ratio: 1/1)" srcSet={set("wide", "webp", 1600, 2880)} sizes="100vw" />
      <source type="image/avif" srcSet={set("tall", "avif", 1000, 1800)} sizes="(max-width: 639px) 200vw, 140vw" />
      <img src={`/app/${name}-hero-tall-1800.webp`} srcSet={set("tall", "webp", 1000, 1800)} sizes="(max-width: 639px) 200vw, 140vw" fetchPriority="high" decoding="async" alt={alt} />
    </picture>
  );
}

/** The pill at the bottom: name, value, unit. The values are found by `data-live` while they count. */
export function Facts({ facts }: { facts: [string, string, string?][] }) {
  return (
    <dl className="aerial-pill">
      {facts.map(([name, value, mark]) => (
        <div key={name}><dt>{name}</dt><dd><span data-live>{value}</span>{mark && <small> {mark}</small>}</dd></div>
      ))}
    </dl>
  );
}
