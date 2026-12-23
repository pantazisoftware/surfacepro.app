"use client";

import { useEffect, useRef } from "react";

/**
 * Back to front. `lag` is how long a layer takes to catch up with the scroll, in ms: far layers feel heavier.
 * The images are made by `npm run hero` from renders/hero_*.webp.
 */
const layers = [
  { name: "right", lag: 190 },
  { name: "left", lag: 130 },
  { name: "center", lag: 70 },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Three phones on separate layers. While the hero scrolls away, --a runs 0 to 1 and each follows its own path (.hero-layer). */
export function HeroLayers({ alt }: { alt: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest("section");
    if (!el || !hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = [...el.children] as HTMLElement[];
    const now = layers.map(() => -1);
    let frame = 0;
    let last = 0;

    const tick = (time: number) => {
      const to = clamp(window.scrollY / hero.offsetHeight);
      const dt = last ? Math.min(64, time - last) : 16;
      last = time;
      let moving = false;
      nodes.forEach((node, i) => {
        const gap = to - now[i];
        const done = now[i] < 0 || Math.abs(gap) < 0.0005;
        now[i] = done ? to : now[i] + gap * (1 - Math.exp(-dt / layers[i].lag));
        moving ||= !done;
        node.style.setProperty("--a", now[i].toFixed(4));
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) last = 0;
    };
    const request = () => {
      frame ||= requestAnimationFrame(tick);
    };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <div ref={ref} className="hero-stage">
      {layers.map(({ name }) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={name}
          src={`/app/hero-${name}-1440.webp`}
          srcSet={`/app/hero-${name}-720.webp 720w, /app/hero-${name}-1440.webp 1440w`}
          sizes="(max-width: 639px) 84vw, clamp(343px, 62vh, 709px)"
          width={1440}
          height={2534}
          fetchPriority={name === "center" ? "high" : "auto"}
          alt={name === "center" ? alt : ""}
          className={`hero-layer hero-${name}`}
        />
      ))}
    </div>
  );
}
