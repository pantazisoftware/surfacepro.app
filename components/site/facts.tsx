"use client";

import { useMetric } from "@/lib/units";

type Rows = [string, string][];

export function Facts({ head, rows, metric }: { head: [string, string]; rows: Rows; metric?: Rows }) {
  const shown = useMetric() && metric ? metric : rows;
  return (
    <table className="facts text-lg">
      <thead><tr><th scope="col">{head[0]}</th><th scope="col">{head[1]}</th></tr></thead>
      <tbody>{shown.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
    </table>
  );
}
