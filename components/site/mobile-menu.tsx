"use client";

import { useRef } from "react";

export function MobileMenu({ label, links }: { label: string; links: { href: string; label: string }[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");
  return (
    <details ref={menu} className="relative md:hidden" onKeyDown={(e) => e.key === "Escape" && close()}>
      <summary className="-mr-2 grid size-11 cursor-pointer list-none place-items-center [&::-webkit-details-marker]:hidden" aria-label={label}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 6h14M2 12h14" /></svg>
      </summary>
      <nav aria-label={label} className="absolute right-0 top-12 max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain w-[min(84vw,320px)] rounded-2xl bg-white p-3 text-ink shadow-[0_24px_60px_-12px_rgb(0_0_0/0.3)]">
        <ul className="text-lg font-semibold leading-snug tracking-[calc(-0.012em+var(--sf-text))]">
          {links.map((n) => (
            <li key={n.href}><a href={n.href} onClick={close} className="block rounded-xl px-3 py-2.5 hover:bg-mist">{n.label}</a></li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
