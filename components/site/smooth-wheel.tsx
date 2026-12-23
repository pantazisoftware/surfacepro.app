"use client";

import { useEffect } from "react";

/** How quickly the page catches up with the wheel, in milliseconds, and the least one notch moves it, in pixels. */
const CATCH_UP = 105;
const NOTCH = 60;

/** macOS reports a notched wheel in odd multiples of this many pixels. Trackpads never do. */
const MAC_STEP = 4.000244140625;

/** Only wheels that click from notch to notch. Trackpads and the Magic Mouse are smooth already and stay untouched. */
function isNotched(e: WheelEvent) {
  if (e.deltaMode !== WheelEvent.DOM_DELTA_PIXEL) return true;
  const old = (e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY ?? 0;
  const steps = e.deltaY / MAC_STEP;
  if (!Number.isInteger(e.deltaY) && Math.abs(steps - Math.round(steps)) < 0.001) return true;
  return old !== 0 && old % 120 === 0 && old !== -3 * e.deltaY;
}

/** Something under the pointer that scrolls by itself, such as an open menu. */
function hasOwnScroll(target: EventTarget | null) {
  for (let el = target as Element | null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
  }
  return false;
}

/** Glides the page to where a mouse wheel would jump. Anything else that scrolls takes over at once. */
export function SmoothWheel() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = 0;
    let now = 0;
    let goal = 0;
    let shown = 0;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const step = (time: number) => {
      // The keyboard, a link or the scroll bar moved the page: let it.
      if (Math.abs(window.scrollY - shown) > 2) return stop();
      const dt = Math.min(50, last ? time - last : 16);
      last = time;
      now += (goal - now) * (1 - Math.exp(-dt / CATCH_UP));
      const there = Math.abs(goal - now) < 0.4;
      if (there) now = goal;
      window.scrollTo({ top: now, behavior: "instant" });
      shown = window.scrollY;
      frame = there ? 0 : requestAnimationFrame(step);
    };
    const wheel = (e: WheelEvent) => {
      if (e.defaultPrevented) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !isNotched(e) || hasOwnScroll(e.target)) return stop();
      e.preventDefault();
      const size = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 34 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? window.innerHeight * 0.9 : 1;
      const move = Math.sign(e.deltaY) * Math.max(NOTCH, Math.abs(e.deltaY) * size);
      if (!frame) {
        now = goal = shown = window.scrollY;
        last = 0;
      }
      // Turning back starts from where the page is, not from where it was heading.
      if ((goal - now) * move < 0) goal = now;
      goal = Math.min(document.documentElement.scrollHeight - window.innerHeight, Math.max(0, goal + move));
      frame ||= requestAnimationFrame(step);
    };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);
  return null;
}
