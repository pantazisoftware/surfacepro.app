"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { visitorCountry } from "@/lib/country";
import { langNames, langs, langTag, type Lang } from "@/lib/i18n/langs";
import { href, pageByPath } from "@/lib/i18n/routes";
import { langOfCountry, suggestion } from "@/lib/i18n/suggest";
import { Flag } from "./flag";

/** The language the visitor chose, kept in their browser only. */
const chosen = {
  get: () => {
    try {
      return langs.find((l) => l === localStorage.getItem("lang"));
    } catch {
      return undefined;
    }
  },
  set: (lang: Lang) => {
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  },
};

/** The same page in every language. Plain links: the document's language changes, so the page loads anew. */
function Choices({ lang, className }: { lang: Lang; className: string }) {
  const { page } = pageByPath(usePathname());
  return (
    <ul className={className}>
      {langs.map((l) => (
        <li key={l}>
          <a href={href(l, page)} onClick={() => chosen.set(l)} hrefLang={langTag(l)} lang={langTag(l)} aria-current={l === lang ? "true" : undefined}>
            <Flag lang={l} />
            {langNames[l]}
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Asks visitors from a country with another language whether they want this page in it: a bar between the header and the page
 * (#lang-bar in shell.tsx) that moves the page down, so it never covers the title. It stays until it is answered, and an answer
 * is remembered.
 */
function Suggestion({ lang, to, close }: { lang: Lang; to: Lang; close: () => void }) {
  const { page } = pageByPath(usePathname());
  const { go } = suggestion[to];
  const { keep, close: closeLabel } = suggestion[lang];
  const stay = () => {
    chosen.set(lang);
    close();
  };
  return createPortal(
    // Long words get smaller instead of leaving the screen.
    <div className="wrap lang-bar-row" style={{ "--chars": go.length + keep.length } as React.CSSProperties}>
      <a href={href(to, page)} hrefLang={langTag(to)} lang={langTag(to)} onClick={() => chosen.set(to)}><Flag lang={to} />{go}</a>
      <button type="button" onClick={stay}>{keep}</button>
      <button type="button" className="lang-bar-close" aria-label={closeLabel} onClick={stay}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m1.500 1.500 11 11m0-11-11 11" /></svg>
      </button>
    </div>,
    document.getElementById("lang-bar")!,
  );
}

/** In the header: the flag alone, a menu with flags and names, and the question whether to change the language. */
export function LanguageMenu({ lang, label }: { lang: Lang; label: string }) {
  const [offer, setOffer] = useState<Lang>();

  useEffect(() => {
    let timer: number | undefined;
    let gone = false;
    visitorCountry().then((country) => {
      const want = chosen.get() ?? langOfCountry(country);
      if (gone || !want || want === lang) return;
      // The bar moves the page down, so it comes early, and not to someone who is already reading.
      timer = window.setTimeout(() => {
        if (window.scrollY < 40) setOffer(want);
      }, 300);
    });
    return () => {
      gone = true;
      window.clearTimeout(timer);
    };
  }, [lang]);

  return (
    <>
      <Menu lang={lang} label={label} />
      {offer && <Suggestion lang={lang} to={offer} close={() => setOffer(undefined)} />}
    </>
  );
}

/** A flag that opens the list of languages. `named` adds the name of the language beside the flag. */
function Menu({ lang, label, named }: { lang: Lang; label: string; named?: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");

  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  return (
    <details ref={menu} className={`lang-menu ${named ? "lang-named" : ""}`} onKeyDown={(e) => {
      if (e.key !== "Escape") return;
      close();
      menu.current?.querySelector("summary")?.focus();
    }}>
      <summary aria-label={`${label}: ${langNames[lang]}`}>
        <Flag lang={lang} />
        {named && <><span>{langNames[lang]}</span><svg width="12" height="12" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 6.500 6 6 6-6" /></svg></>}
      </summary>
      <nav aria-label={label}><Choices lang={lang} className="lang-list" /></nav>
    </details>
  );
}

/** In the footer, across from the logo: the same menu, with the name of the language beside its flag. */
export function LanguageSwitcher(props: { lang: Lang; label: string }) {
  return <Menu {...props} named />;
}
