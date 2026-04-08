"use client";

import { useRef, useState, useCallback, useEffect } from "react";

const screenshots = [
  { src: "/screenshots/screenshot-1.svg", alt: "AR measurement mode" },
  { src: "/screenshots/screenshot-2.svg", alt: "GPS satellite map view" },
  { src: "/screenshots/screenshot-3.svg", alt: "Saved measurements list" },
  { src: "/screenshots/screenshot-4.svg", alt: "PDF export report" },
  { src: "/screenshots/screenshot-5.svg", alt: "Diagram annotations" },
];

export function ScreenshotsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 220 + 24; // card width + gap
    el.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section id="screenshots" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
              See it in action
            </h2>
            <p className="mt-3 text-zinc-500">
              Precise measurement UI designed for speed and clarity.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-50 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
        <div
          ref={scrollRef}
          role="region"
          aria-label="App screenshots"
          className="mt-10 flex gap-6 overflow-x-hidden snap-x snap-mandatory scroll-smooth"
        >
          {screenshots.map((screenshot) => (
            <div
              key={screenshot.src}
              className="shrink-0 snap-start"
            >
              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  width={220}
                  height={440}
                  className="block"
                />
              </div>
              <p className="mt-3 text-center text-xs text-zinc-500">
                {screenshot.alt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
