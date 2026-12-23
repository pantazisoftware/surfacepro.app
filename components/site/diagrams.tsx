"use client";

import { useNum, useUi } from "@/lib/i18n/client";
import { fill } from "@/lib/i18n/langs";
import { useMetric } from "@/lib/units";

/** Technical drawings. All numbers are computed from the shapes drawn. */
const blue = "#007aff";
const ink = "#1d1d1f";
const gray = "#6e6e73";

function Label({ x, y, children, color = gray, anchor = "middle" }: { x: number; y: number; children: React.ReactNode; color?: string; anchor?: "middle" | "start" | "end" }) {
  return <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" className="plan-label" fill={color}>{children}</text>;
}

function Drawing({ viewBox, label, children }: { viewBox: string; label: string; children: React.ReactNode }) {
  return (
    <div className="wrap">
      <div className="stage fit fit-plan p-[2.5%]">
        <svg viewBox={viewBox} role="img" aria-label={label}>{children}</svg>
      </div>
    </div>
  );
}

/** One acre drawn on a US football field: 43,560 / 160 = 272 ft of its 360 ft length. */
function AcrePlan() {
  const ui = useUi();
  const num = useNum();
  const S = 3;
  return (
    <Drawing viewBox="-30 -90 1140 680" label={ui.alt.acre}>
      <g transform="translate(0 10)">
        <rect width={360 * S} height={160 * S} fill="#fff" stroke="#c7c7cc" strokeWidth="4" />
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${(30 + i * 30) * S} 0v${160 * S}`} stroke="#d1d1d6" strokeWidth={i % 10 ? 2 : 4} />)}
        <rect width={272.25 * S} height={160 * S} fill={blue} fillOpacity=".13" stroke={blue} strokeWidth="6" strokeLinejoin="round" />
        <text x={136 * S} y={80 * S} textAnchor="middle" dominantBaseline="central" fill={ink} fontSize="104" fontWeight="600" letterSpacing="-1.6">{ui.oneAcre}</text>
        <Label x={136 * S} y={-46} color="#0058b8">{num(272.25)} ft</Label>
        <Label x={180 * S} y={160 * S + 52}>{fill(ui.endZones, { length: `${num(360)} ft` })}</Label>
      </g>
    </Drawing>
  );
}

/** One hectare, a square of 100 m, with a soccer field of 105 x 68 m drawn over it at the same scale. */
function HectarePlan() {
  const ui = useUi();
  const S = 5.1;
  const [w, h] = [105, 68];
  const box = (depth: number, wide: number) => [0, 1].map((end) => <rect key={`${depth}${end}`} x={end ? w - depth : 0} y={(h - wide) / 2} width={depth} height={wide} />);
  return (
    <Drawing viewBox="-300 -76 1110 662" label={ui.alt.hectare}>
      <g transform={`scale(${S})`}>
        <rect width="100" height="100" fill="#fff" />
        <g transform={`translate(${(100 - w) / 2} ${(100 - h) / 2})`} fill="none" stroke="#c7c7cc" strokeWidth=".5">
          <rect width={w} height={h} fill="#fff" strokeWidth=".8" />
          <path d={`M${w / 2} 0v${h}`} />
          <circle cx={w / 2} cy={h / 2} r="9.15" />
          {box(16.5, 40.32)}
          {box(5.5, 18.32)}
        </g>
        <rect width="100" height="100" fill={blue} fillOpacity=".13" stroke={blue} strokeWidth="1.2" strokeLinejoin="round" />
      </g>
      <text x={50 * S} y={50 * S} textAnchor="middle" dominantBaseline="central" fill={ink} fontSize="88" fontWeight="600" letterSpacing="-1.6">{ui.oneHectare}</text>
      <Label x={50 * S} y={-40} color="#0058b8">100 m</Label>
      <Label x={-34} y={50 * S} color="#0058b8" anchor="end">100 m</Label>
      <Label x={50 * S} y={100 * S + 46}>{fill(ui.soccerField, { size: `${w} × ${h} m` })}</Label>
    </Drawing>
  );
}

/** An acre for visitors who measure in feet, a hectare for everyone else. */
export function LandSize() {
  return useMetric() ? <HectarePlan /> : <AcrePlan />;
}
