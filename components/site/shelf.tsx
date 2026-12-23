"use client";

import Link from "next/link";
import { useRef } from "react";
import { useUi } from "@/lib/i18n/client";
import { useMetric } from "@/lib/units";

/** `metric` is the same picture for visitors who use meters, when it shows measurements. */
export type Card = { href: string; title: string; text: string; src: string; metric?: string; pos?: string };

type Props = {
  cards: Card[];
  /** For a parent that moves the cards itself. `onMove` replaces what the arrows do; it returns false to leave it to the list. */
  list?: React.RefObject<HTMLUListElement | null>;
  onMove?: (dir: number) => boolean;
};

export function Shelf({ cards, list: outer, onMove }: Props) {
  const metric = useMetric();
  const ui = useUi();
  const own = useRef<HTMLUListElement>(null);
  const list = outer ?? own;
  const move = (dir: number) => {
    if (!onMove?.(dir)) list.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  };
  return (
    <>
      <ul ref={list} className="shelf">
        {cards.map((c) => (
          <li key={c.href}>
            {/* Not draggable: Safari takes a press that moves a little for the start of a drag, and the link would not open. */}
            <Link href={c.href} className="shelf-card" draggable={false}>
              <div>
                <h3 className="title-sm">{c.title}</h3>
                <p className="mt-1 text-soft">{c.text}</p>
              </div>
              <span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={(metric && c.metric) || c.src} alt="" draggable={false} loading="lazy" decoding="async" style={{ objectPosition: c.pos }} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="wrap mt-7 flex justify-end gap-3">
        {[-1, 1].map((d) => (
          <button key={d} type="button" className="round-btn" onClick={() => move(d)} aria-label={d < 0 ? ui.previous : ui.next}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d < 0 ? "M11 3 5 9l6 6" : "M7 3l6 6-6 6"} /></svg>
          </button>
        ))}
      </div>
    </>
  );
}
