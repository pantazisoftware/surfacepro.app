import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "SurfacePro terms of service. Read the terms and conditions for using the SurfacePro iOS measurement app.",
  alternates: {
    canonical: "https://surfacepro.app/terms",
  },
  openGraph: {
    title: "Terms of Service — SurfacePro",
    description:
      "Terms and conditions for using the SurfacePro iOS measurement app.",
    url: "https://surfacepro.app/terms",
  },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <header>
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          Legal
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Last updated: April 7, 2026
        </p>
      </header>

      <Separator className="my-8" />

      <div className="space-y-8 text-zinc-600 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-zinc-950 [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:text-zinc-950 [&_strong]:text-zinc-800">
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p className="mt-3 text-sm leading-relaxed">
            By downloading, installing, or using SurfacePro (&ldquo;the app&rdquo;), you agree to these Terms of Service. If you do not agree, do not use the app.
          </p>
        </section>

        <section>
          <h2>2. Description of Service</h2>
          <p className="mt-3 text-sm leading-relaxed">
            SurfacePro is a surface measurement tool for iOS that uses ARKit augmented reality and GPS technology to help users measure real-world surface areas. The app provides two measurement modes:
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
            <li><strong>AR Mode:</strong> Uses the device camera and ARKit to place measurement points in augmented reality</li>
            <li><strong>GPS Mode:</strong> Uses device GPS to place measurement points at real-world coordinates</li>
          </ul>
        </section>

        <section>
          <h2>3. Measurement Accuracy Disclaimer</h2>
          <p className="mt-3 text-sm leading-relaxed">
            <strong>Important:</strong> SurfacePro is designed as a practical measurement aid, not a certified surveying instrument.
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
            <li>Measurements are <strong>estimates</strong> and may vary based on device hardware, environmental conditions, lighting, surface type, and GPS signal quality</li>
            <li>AR mode accuracy depends on device capabilities (LiDAR-equipped devices provide higher accuracy)</li>
            <li>GPS mode accuracy depends on satellite signal quality and may vary by several meters</li>
            <li><strong>Do not rely on SurfacePro for legal surveys, property boundaries, construction engineering, or any application where measurement errors could result in financial loss, property disputes, or safety hazards</strong></li>
            <li>For professional or legal purposes, always consult a licensed surveyor</li>
          </ul>
        </section>

        <section>
          <h2>4. In-App Purchase</h2>
          <div className="mt-4 space-y-4">
            <div>
              <h3>Free Tier</h3>
              <p className="mt-1 text-sm leading-relaxed">
                The app offers basic functionality for free, including limited measurement points per polygon and a limited number of saved measurements.
              </p>
            </div>
            <div>
              <h3>Pro &mdash; One-Time Purchase</h3>
              <ul className="mt-1 space-y-1.5 text-sm leading-relaxed">
                <li>A single, one-time purchase unlocks all Pro features permanently, including unlimited measurement points, unlimited saved measurements, multi-polygon support, export capabilities (PDF, KML, GPX), polygon distance analysis, and diagram annotations</li>
                <li>There is no subscription and no recurring charges</li>
                <li>The price is displayed in the app before purchase</li>
                <li>Payment is charged to your Apple ID account at confirmation of purchase</li>
              </ul>
            </div>
            <div>
              <h3>Refunds</h3>
              <p className="mt-1 text-sm leading-relaxed">
                All purchases are processed by Apple. Refund requests must be submitted to Apple according to their{" "}
                <a href="https://support.apple.com/en-us/HT204084" className="text-zinc-950 underline underline-offset-4 hover:text-zinc-700" target="_blank" rel="noopener noreferrer">
                  refund policy
                </a>.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2>5. Acceptable Use</h2>
          <p className="mt-3 text-sm leading-relaxed">
            You agree to use SurfacePro only for lawful purposes. You may not:
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
            <li>Use the app to trespass or measure property you do not have permission to access</li>
            <li>Reverse engineer, decompile, or disassemble the app</li>
            <li>Redistribute, sublicense, or resell the app or its content</li>
            <li>Use the app in any way that violates applicable laws or regulations</li>
          </ul>
        </section>

        <section>
          <h2>6. Intellectual Property</h2>
          <p className="mt-3 text-sm leading-relaxed">
            SurfacePro, including its design, code, graphics, and content, is owned by the developer and protected by copyright and intellectual property laws. Your purchase grants you a limited, non-exclusive, non-transferable license to use the app for personal or professional measurement purposes.
          </p>
        </section>

        <section>
          <h2>7. Privacy</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Your use of SurfacePro is also governed by our{" "}
            <a href="/privacy" className="text-zinc-950 underline underline-offset-4 hover:text-zinc-700">
              Privacy Policy
            </a>. By using the app, you consent to the data practices described in the Privacy Policy.
          </p>
        </section>

        <section>
          <h2>8. Limitation of Liability</h2>
          <p className="mt-3 text-sm leading-relaxed">
            To the maximum extent permitted by law:
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
            <li>SurfacePro is provided &ldquo;as is&rdquo; without warranties of any kind, express or implied</li>
            <li>We do not warrant that measurements will be accurate, complete, or error-free</li>
            <li>We are not liable for any damages arising from your use of or inability to use the app, including but not limited to direct, indirect, incidental, or consequential damages</li>
            <li>Our total liability shall not exceed the amount you paid for the app in the 12 months preceding the claim</li>
          </ul>
        </section>

        <section>
          <h2>9. Indemnification</h2>
          <p className="mt-3 text-sm leading-relaxed">
            You agree to indemnify and hold harmless the developer from any claims, losses, or damages arising from your use of SurfacePro, including any reliance on measurements provided by the app.
          </p>
        </section>

        <section>
          <h2>10. Termination</h2>
          <p className="mt-3 text-sm leading-relaxed">
            We reserve the right to terminate or suspend your access to the app at any time, without prior notice, for conduct that we believe violates these Terms or is harmful to other users or the app.
          </p>
        </section>

        <section>
          <h2>11. Changes to Terms</h2>
          <p className="mt-3 text-sm leading-relaxed">
            We may update these Terms of Service from time to time. Continued use of the app after changes constitutes acceptance of the new terms. Material changes will be communicated through app updates.
          </p>
        </section>

        <section>
          <h2>12. Governing Law</h2>
          <p className="mt-3 text-sm leading-relaxed">
            These Terms shall be governed by and construed in accordance with the laws of Romania, without regard to conflict of law provisions.
          </p>
        </section>

        <section>
          <h2>13. Apple&apos;s Standard EULA</h2>
          <p className="mt-3 text-sm leading-relaxed">
            In addition to these terms, your use of SurfacePro is subject to Apple&apos;s{" "}
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" className="text-zinc-950 underline underline-offset-4 hover:text-zinc-700" target="_blank" rel="noopener noreferrer">
              Standard End User License Agreement (EULA)
            </a>{" "}
            for licensed applications.
          </p>
        </section>

        <section>
          <h2>14. Contact</h2>
          <p className="mt-3 text-sm leading-relaxed">
            If you have questions about these Terms of Service, please contact us at:{" "}
            <a href="mailto:contact@surfacepro.app" className="text-zinc-950 underline underline-offset-4 hover:text-zinc-700">
              contact@surfacepro.app
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
