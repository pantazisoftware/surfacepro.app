"use client";

import { useMetric } from "@/lib/units";

/** Shows `metric` instead of `us` to visitors from countries that measure in meters. */
export function Units({ us, metric }: { us: React.ReactNode; metric?: React.ReactNode }) {
  return useMetric() && metric !== undefined ? metric : us;
}
