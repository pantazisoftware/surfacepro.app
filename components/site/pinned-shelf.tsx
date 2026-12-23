"use client";

import { useCallback, useEffect, useRef } from "react";
import { Section } from "./section";
import { Shelf, type Card } from "./shelf";

/** From one card to the next: its width and the gap. */
const step = (list: HTMLElement) => {
  const [a, b] = list.children as unknown as HTMLElement[];
  return b ? b.offsetLeft - a.offsetLeft : list.clientWidth;
};

/**
 * A row of cards that moves sideways as the page scrolls down. The section stays on screen until the last card is in view
 * (see .pin in globals.css). The row still scrolls by itself, by swipe, trackpad or Tab, and then takes the page along.
 */
export function PinnedShelf({ title, tagline, cards }: { title: string; tagline: string; cards: Card[] }) {
  const pin = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  /** Page positions where the cards start and stop moving, and how far the row can go. Null while the section is not pinned. */
  const measure = useCallback(() => {
    const p = pin.current, v = view.current, l = list.current;
    if (!p || !v || !l || getComputedStyle(v).position !== "sticky") return null;
    const top = p.getBoundingClientRect().top + window.scrollY;
    const room = p.offsetHeight - v.offsetHeight;
    const max = l.scrollWidth - l.clientWidth;
    // The rest before the first move is shorter than the one after the last.
    const rest = Math.max(0, room - max) / 2.5;
    const from = top + rest;
    return max > 0 && room > rest ? { top, end: top + room, from, to: from + Math.min(max, room - rest), max } : null;
  }, []);

  useEffect(() => {
    const l = list.current;
    if (!l) return;
    let at = measure();
    // Where this code last put the row. Its scroll event arrives a frame later, when the page may already be further on.
    let mine = 0;
    const expected = () => (at ? Math.min(1, Math.max(0, (window.scrollY - at.from) / (at.to - at.from))) * at.max : 0);
    const page = () => {
      if (!at) return;
      const x = expected();
      if (Math.abs(l.scrollLeft - x) > 0.5) l.scrollLeft = x;
      mine = l.scrollLeft;
    };
    // The row was moved by hand: bring the page to the matching place. It shows no change, because the section is pinned.
    const row = () => {
      if (!at || Math.abs(l.scrollLeft - mine) <= 1.5) return;
      const pinned = window.scrollY >= at.top - 1 && window.scrollY <= at.end + 1;
      if (pinned || l.contains(document.activeElement)) {
        window.scrollTo({ top: at.from + (l.scrollLeft / at.max) * (at.to - at.from), behavior: "instant" });
      } else page();
    };
    const size = () => {
      at = measure();
      page();
    };
    // Anything above that changes height moves the section too.
    const watch = new ResizeObserver(size);
    watch.observe(document.body);
    watch.observe(l);
    window.addEventListener("scroll", page, { passive: true });
    l.addEventListener("scroll", row, { passive: true });
    page();
    return () => {
      watch.disconnect();
      window.removeEventListener("scroll", page);
      l.removeEventListener("scroll", row);
    };
  }, [measure]);

  const onMove = (dir: number) => {
    const at = measure(), l = list.current;
    if (!at || !l) return false;
    const by = step(l);
    const next = Math.min(at.max, Math.max(0, (Math.round(l.scrollLeft / by) + dir) * by));
    window.scrollTo({ top: at.from + (next / at.max) * (at.to - at.from), behavior: "smooth" });
    return true;
  };

  return (
    <div ref={pin} className="pin" style={{ "--n": cards.length } as React.CSSProperties}>
      <div ref={view} className="pin-view">
        <Section tone="mist" title={title} tagline={tagline}>
          <Shelf cards={cards} list={list} onMove={onMove} />
        </Section>
      </div>
    </div>
  );
}
