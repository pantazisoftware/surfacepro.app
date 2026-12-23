"use client";

import { useEffect, useRef } from "react";

/** Distance from the top and bottom of the window, and the shortest the pill gets, in pixels. */
const INSET = 8;
const SHORTEST = 56;

/** The page's scroll bar: a pill that floats over the page, with no track. The browser's own bar is hidden where this shows (globals.css). */
export function ScrollPill() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current;
    const pill = el?.firstElementChild as HTMLElement | null;
    if (!el || !pill) return;
    const root = document.documentElement;
    let size = 0;
    let grip: number | null = null;
    let rest = 0;

    const far = () => root.scrollHeight - window.innerHeight;
    const run = () => window.innerHeight - INSET * 2 - size;
    const place = () => {
      const t = far() > 0 ? Math.min(1, Math.max(0, window.scrollY / far())) : 0;
      pill.style.transform = `translateY(${INSET + t * run()}px)`;
    };
    const measure = () => {
      el.hidden = far() < 2;
      size = Math.max(SHORTEST, ((window.innerHeight - INSET * 2) * window.innerHeight) / root.scrollHeight);
      pill.style.height = `${size}px`;
      place();
    };
    const moving = () => {
      place();
      el.dataset.on = "true";
      clearTimeout(rest);
      rest = window.setTimeout(() => delete el.dataset.on, 900);
    };
    const to = (y: number) => window.scrollTo({ top: ((y - INSET - (grip ?? 0)) / Math.max(1, run())) * far(), behavior: "instant" });

    const down = (e: PointerEvent) => {
      if (e.button) return;
      e.preventDefault();
      const box = pill.getBoundingClientRect();
      // Outside the pill it comes to the pointer; on the pill it stays where it was gripped.
      const onPill = e.clientY >= box.top && e.clientY <= box.bottom;
      grip = onPill ? e.clientY - box.top : size / 2;
      el.setPointerCapture(e.pointerId);
      el.dataset.drag = "true";
      if (!onPill) to(e.clientY);
    };
    const move = (e: PointerEvent) => {
      if (grip !== null) to(e.clientY);
    };
    const up = () => {
      grip = null;
      delete el.dataset.drag;
    };

    const watch = new ResizeObserver(measure);
    watch.observe(document.body);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", moving, { passive: true });
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    measure();
    return () => {
      clearTimeout(rest);
      watch.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", moving);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, []);

  return <div ref={bar} className="scroll-pill" aria-hidden="true" hidden><i /></div>;
}
