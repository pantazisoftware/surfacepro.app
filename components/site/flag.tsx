import { useId } from "react";
import type { Lang } from "@/lib/i18n/langs";

const bars = (a: string, b: string, c: string) => <><path fill={a} d="M0 0h11v32H0z" /><path fill={b} d="M11 0h10v32H11z" /><path fill={c} d="M21 0h11v32H21z" /></>;

/** Drawn for a circle of 32. Emoji flags are missing on Windows. */
const flags: Record<Lang, React.ReactNode> = {
  en: (
    <>
      <path fill="#fff" d="M0 0h32v32H0z" />
      <path stroke="#c8102e" strokeWidth="2.46" d="M0 1.23h32M0 6.15h32M0 11.08h32M0 16h32M0 20.92h32M0 25.85h32M0 30.77h32" />
      <path fill="#1b2a5e" d="M0 0h17v17.2H0z" />
      <g fill="#fff">{[[6.4, 4.4], [11.6, 4.4], [3.8, 8.8], [9, 8.8], [14.2, 8.8], [6.4, 13.2], [11.6, 13.2]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.15" />)}</g>
    </>
  ),
  es: (
    <>
      <path fill="#c60b1e" d="M0 0h32v32H0z" />
      <path fill="#ffc400" d="M0 8h32v16H0z" />
      <path fill="#c60b1e" d="M8.500 13h6v4.400a3 3 0 0 1-6 0z" />
      <path fill="#ad1519" d="M8.700 10.700h5.600l-.7 1.700H9.400z" />
      <path fill="#fff" d="M11.500 14h2v2.500h-2z" />
    </>
  ),
  it: bars("#008c45", "#fff", "#cd212a"),
  de: <><path d="M0 0h32v11H0z" fill="#111" /><path d="M0 11h32v10H0z" fill="#dd0000" /><path d="M0 21h32v11H0z" fill="#ffce00" /></>,
  fr: bars("#002395", "#fff", "#ed2939"),
  pt: (
    <>
      <path fill="#d9001b" d="M0 0h32v32H0z" />
      <path fill="#046a38" d="M0 0h12.500v32H0z" />
      <circle cx="12.500" cy="16" r="6" fill="#ffe000" />
      <path fill="#fff" stroke="#d9001b" strokeWidth="1.600" d="M9.700 12.700h5.600v3.900a2.800 2.800 0 0 1-5.600 0z" />
      <path fill="#1b3f9c" d="M11.700 14.200h1.600v2.600h-1.600z" />
    </>
  ),
  "pt-br": (
    <>
      <path fill="#009739" d="M0 0h32v32H0z" />
      <path fill="#fedd00" d="M16 4.500 29 16 16 27.500 3 16z" />
      <circle cx="16" cy="16" r="5.800" fill="#012169" />
      <path fill="none" stroke="#fff" strokeWidth="1.500" d="M10.500 14.900c4-.7 8 .3 10.900 3.300" />
    </>
  ),
  pl: <><path fill="#fff" d="M0 0h32v16H0z" /><path fill="#dc143c" d="M0 16h32v16H0z" /></>,
  ro: bars("#002b7f", "#fcd116", "#ce1126"),
};

export function Flag({ lang, size = 22 }: { lang: Lang; size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="flag">
      <clipPath id={id}><circle cx="16" cy="16" r="16" /></clipPath>
      <g clipPath={`url(#${id})`}>{flags[lang]}</g>
      <circle cx="16" cy="16" r="15.250" fill="none" stroke="#000" strokeOpacity="0.16" strokeWidth="1.500" />
    </svg>
  );
}
