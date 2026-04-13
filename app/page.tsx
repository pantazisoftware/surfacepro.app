import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScreenshotsCarousel } from "@/components/screenshots-carousel";
import { Separator } from "@/components/ui/separator";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-zinc-950">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-zinc-700 bg-zinc-900 font-mono text-[11px] tracking-widest text-zinc-400">
                Designed for iPhone
              </Badge>
            </div>
            <h1 className="mt-6 text-[2.75rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Measure any surface{" "}
              <span className="text-zinc-500">with precision.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
              Turn your iPhone into a professional measurement tool.
              Point your camera or walk a perimeter &mdash; get instant
              area and perimeter calculations.
            </p>

            {/* Mode labels */}
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                  <circle cx="12" cy="13" r="3" />
                </svg>
                <span className="text-sm font-medium text-zinc-300">AR Mode</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
                <span className="text-sm font-medium text-zinc-300">GPS Mode</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span className="text-sm font-medium text-zinc-300">Enhanced with LiDAR</span>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="https://apps.apple.com/us/app/surfacepro-area-measure/id6761861093"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-black transition-opacity hover:opacity-80"
              >
                <svg width="18" height="22" viewBox="0 0 814 1000" fill="currentColor" aria-hidden="true">
                  <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.3-81.4-105.4-209.6-105.4-330.8 0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8.7 15.6 1.3 18.2 2.2.3 5.8.7 9.3.7 45.3 0 103.8-30.4 140.4-70.8z" />
                </svg>
                <span className="text-sm font-semibold">Download on the App Store</span>
              </a>
              <span className="text-xs text-zinc-500">
                Free to try &middot; One-time purchase for Pro
              </span>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow effect behind device */}
              <div className="absolute -inset-8 rounded-[3rem] bg-zinc-800/30 blur-2xl" />
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/screenshots/main_ss.webp"
                  alt="SurfacePro app measuring a surface"
                  width={400}
                  height={800}
                  className="block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModeIllustration({
  icon,
  title,
  description,
  specs,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  specs: { label: string; value: string }[];
}) {
  return (
    <Card className="border border-zinc-200 bg-white shadow-sm">
      <CardContent className="p-6">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-zinc-950">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          {description}
        </p>
        <Separator className="my-4" />
        <dl className="grid grid-cols-2 gap-3">
          {specs.map((spec) => (
            <div key={spec.label}>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {spec.label}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-zinc-950">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}

function ModesSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
            Two ways to measure
          </h2>
          <p className="mt-3 text-zinc-600">
            Choose the right mode for the job.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <ModeIllustration
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                <circle cx="12" cy="13" r="3" />
              </svg>
            }
            title="AR Mode"
            description="Point your camera at any surface — floor, wall, yard, roof. Tap to place measurement points and get instant area and perimeter. Works on any iPhone with ARKit. LiDAR devices get enhanced 3D mesh detection."
            specs={[
              { label: "Accuracy", value: "Sub-cm (LiDAR)" },
              { label: "Without LiDAR", value: "~2-5 cm" },
              { label: "Points", value: "Up to 50" },
              { label: "Network", value: "Offline capable" },
            ]}
          />
          <ModeIllustration
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                <path d="M2 12h20" />
              </svg>
            }
            title="GPS Mode"
            description="Walk the perimeter of a field, lot, or property and drop GPS pins at the corners. See your polygon overlaid on a satellite map in real time. Get area, perimeter, slope, and elevation data."
            specs={[
              { label: "Area accuracy", value: "<0.3% at 10km" },
              { label: "Position", value: "Real-time shown" },
              { label: "Terrain", value: "Slope & altitude" },
              { label: "Validation", value: "Self-intersect check" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function FeatureItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600">
        {icon}
      </div>
      <div>
        <h3 className="text-sm font-semibold text-zinc-950">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-zinc-600">
          {description}
        </p>
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="bg-zinc-50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
            Built for professionals
          </h2>
          <p className="mt-3 text-zinc-600">
            Everything you need for accurate surface measurement.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureItem
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            }
            title="Multi-Polygon Support"
            description="Measure adjacent areas and see distances between them. Perfect for complex layouts with multiple zones."
          />
          <FeatureItem
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            }
            title="PDF / KML / GPX Export"
            description="Generate professional PDF reports with diagrams. Export to KML for Google Earth or GPX for mapping software."
          />
          <FeatureItem
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
            }
            title="Diagram Annotations"
            description="7 annotation tools including text, arrows, shapes, and hatch patterns. Full color picker and 30-level undo."
          />
          <FeatureItem
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="9" y1="21" x2="9" y2="9" />
              </svg>
            }
            title="Edge Lengths & Analysis"
            description="See individual side measurements, per-edge slope calculations in degrees and percent, and distances between polygons."
          />
          <FeatureItem
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            }
            title="Map View & Location Tags"
            description="See all saved measurements on a map, clustered by location. Each measurement stores where it was taken."
          />
          <FeatureItem
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
            }
            title="LiDAR Enhanced"
            description="3-layer accuracy system: LiDAR mesh detection, plane geometry, estimated plane. Sub-centimeter accuracy on Pro devices."
          />
        </div>
      </div>
    </section>
  );
}

function ScreenshotsSection() {
  return <ScreenshotsCarousel />;
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-950" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function DashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-zinc-400" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function ComparisonCell({ value }: { value: string }) {
  if (value === "Yes") return <CheckIcon />;
  if (value === "\u2014") return <DashIcon />;
  return <span>{value}</span>;
}

function ComparisonSection() {
  const rows = [
    {
      feature: "Measurement points",
      free: "8",
      pro: "50",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <circle cx="12" cy="12" r="10" />
        </svg>
      ),
    },
    {
      feature: "Saved measurements",
      free: "3",
      pro: "Unlimited",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
          <polyline points="17 21 17 13 7 13 7 21" />
        </svg>
      ),
    },
    {
      feature: "AR measurement",
      free: "Yes",
      pro: "Yes",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      ),
    },
    {
      feature: "GPS measurement",
      free: "Yes",
      pro: "Yes",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <path d="M2 12h20" />
        </svg>
      ),
    },
    {
      feature: "LiDAR enhanced",
      free: "Yes",
      pro: "Yes",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      ),
    },
    {
      feature: "Multi-polygon",
      free: "\u2014",
      pro: "Yes",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
    },
    {
      feature: "PDF / KML / GPX export",
      free: "\u2014",
      pro: "Yes",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      ),
    },
    {
      feature: "Diagram annotations",
      free: "\u2014",
      pro: "Yes",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
        </svg>
      ),
    },
    {
      feature: "Polygon analysis",
      free: "\u2014",
      pro: "Yes",
      icon: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-zinc-50 py-20">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
            Free vs Pro
          </h2>
          <p className="mt-3 text-zinc-600">
            No subscription. Buy once, own it forever.
          </p>
        </div>
        <div className="mt-10 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-100">
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Feature
                </th>
                <th className="px-5 py-3 text-center text-xs font-medium uppercase tracking-wider text-zinc-500">
                  Free
                </th>
                <th className="px-5 py-3 text-center text-xs font-medium uppercase tracking-wider text-zinc-950">
                  Pro
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {rows.map((row) => (
                <tr key={row.feature}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-zinc-500">
                        {row.icon}
                      </span>
                      <span className="text-zinc-700">{row.feature}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-center text-zinc-500">
                      <ComparisonCell value={row.free} />
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-center font-medium text-zinc-950">
                      <ComparisonCell value={row.pro} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function UseCasesSection() {
  const cases = [
    { role: "Homeowners", desc: "Rooms, yards, patios, driveways" },
    { role: "Landscapers", desc: "Lawn areas, garden beds, mulch coverage" },
    { role: "Contractors", desc: "Flooring, painting, tiling estimates" },
    { role: "Real Estate", desc: "Lot sizes and floor areas on site" },
    { role: "Agriculture", desc: "Field plots, irrigation, crop areas" },
    { role: "Recreation", desc: "Campsites, sports fields, event spaces" },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
            Who it&apos;s for
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {cases.map((c) => (
            <div
              key={c.role}
              className="rounded-xl border border-zinc-200 bg-white p-4 text-center shadow-sm"
            >
              <p className="text-sm font-semibold text-zinc-950">{c.role}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="bg-zinc-950">
      <div className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Start measuring today
        </h2>
        <p className="mx-auto mt-4 max-w-md text-zinc-400">
          Download SurfacePro for free. Upgrade to Pro with a one-time purchase
          &mdash; no subscription, no recurring charges.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href="https://apps.apple.com/us/app/surfacepro-area-measure/id6761861093"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-black transition-opacity hover:opacity-80"
          >
            <svg width="18" height="22" viewBox="0 0 814 1000" fill="currentColor">
              <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.3-81.4-105.4-209.6-105.4-330.8 0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8.7 15.6 1.3 18.2 2.2.3 5.8.7 9.3.7 45.3 0 103.8-30.4 140.4-70.8z" />
            </svg>
            <span className="text-sm font-semibold">Download on the App Store</span>
          </a>
          <span className="text-xs text-zinc-500">
            Requires iOS 17.0 or later
          </span>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "SurfacePro",
    alternateName: "SurfacePro — Area Measure",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "iOS 17.0+",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free to try. One-time purchase for Pro features.",
    },
    description:
      "Measure any surface area using your iPhone camera or GPS. AR and GPS modes with LiDAR support, export to PDF/KML/GPX.",
    url: "https://surfacepro.app",
    downloadUrl:
      "https://apps.apple.com/us/app/surfacepro-area-measure/id6761861093",
    screenshot: "https://surfacepro.app/screenshots/main_ss.webp",
    featureList:
      "AR Measurement, GPS Measurement, LiDAR Enhanced, Multi-Polygon Support, PDF/KML/GPX Export, Diagram Annotations",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <ModesSection />
      <FeaturesSection />
      <ScreenshotsSection />
      <ComparisonSection />
      <UseCasesSection />
      <CTASection />
    </>
  );
}
