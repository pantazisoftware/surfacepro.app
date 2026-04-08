import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "SurfacePro privacy policy. All measurement data is stored locally on your device. No analytics, no tracking, no accounts required.",
  alternates: {
    canonical: "https://surfacepro.app/privacy",
  },
  openGraph: {
    title: "Privacy Policy — SurfacePro",
    description:
      "SurfacePro privacy policy. All data stored locally on your device. No analytics, no tracking.",
    url: "https://surfacepro.app/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <header>
        <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
          Legal
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-950">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Last updated: April 7, 2026
        </p>
      </header>

      <Separator className="my-8" />

      <div className="space-y-8 text-zinc-600 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-zinc-950 [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:text-zinc-950 [&_strong]:text-zinc-800">
        <section>
          <h2>Overview</h2>
          <p className="mt-3 text-sm leading-relaxed">
            SurfacePro (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;the app&rdquo;) is a surface measurement tool for iOS. We respect your privacy and are committed to protecting your personal data. This policy explains what data the app collects, how it is used, and your rights.
          </p>
        </section>

        <section>
          <h2>Data We Collect</h2>

          <div className="mt-4 space-y-6">
            <div>
              <h3>Camera Access</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
                <li><strong>Purpose:</strong> Used solely for ARKit augmented reality surface measurement</li>
                <li><strong>Storage:</strong> Camera feed is processed in real-time on your device. We do not record, transmit, or store video footage</li>
                <li><strong>Optional screenshots:</strong> If you enable &ldquo;Capture Screenshot on Save&rdquo; in Settings, a single screenshot is saved locally on your device with each measurement</li>
              </ul>
            </div>

            <div>
              <h3>Location Data</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
                <li><strong>Purpose:</strong> Used in GPS measurement mode to place polygon corners at real-world coordinates, and optionally to tag AR measurements with a location for easier retrieval</li>
                <li><strong>Storage:</strong> Location coordinates are stored locally on your device as part of saved measurements</li>
                <li><strong>Control:</strong> You can disable location tagging for AR measurements in Settings &gt; &ldquo;Attach Location to Measurements&rdquo;. GPS mode requires location access to function</li>
                <li><strong>Transmission:</strong> Location data is never transmitted to our servers or any third party</li>
              </ul>
            </div>

            <div>
              <h3>Motion &amp; Sensor Data</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
                <li><strong>Purpose:</strong> Used by ARKit for accurate surface tracking and altitude measurement</li>
                <li><strong>Storage:</strong> Processed in real-time on your device. Not stored or transmitted</li>
              </ul>
            </div>

            <div>
              <h3>Measurement Data</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
                <li><strong>Purpose:</strong> Your saved measurements (surface areas, perimeters, polygon points, annotations)</li>
                <li><strong>Storage:</strong> Stored locally on your device using SwiftData. We do not have access to your measurements</li>
                <li><strong>Export:</strong> You may choose to export measurements as PDF, KML, or GPX files. These files are created locally and shared only through your explicit action</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2>Purchase &amp; Payment Data</h2>
          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
            <li><strong>Processing:</strong> The one-time in-app purchase to unlock Pro features is processed entirely by Apple through the App Store. We do not collect or store any payment information</li>
            <li><strong>Third-party service:</strong> We use RevenueCat to verify your purchase status. RevenueCat receives an anonymous app user ID to confirm your entitlement. RevenueCat does not receive your name, email, or personal information from our app</li>
            <li>
              <strong>RevenueCat Privacy Policy:</strong>{" "}
              <a href="https://www.revenuecat.com/privacy" className="text-zinc-950 underline underline-offset-4 hover:text-zinc-700" target="_blank" rel="noopener noreferrer">
                revenuecat.com/privacy
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2>Data We Do NOT Collect</h2>
          <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
            <li>We do not collect your name, email address, or any personal identifiers</li>
            <li>We do not use analytics or tracking SDKs</li>
            <li>We do not serve advertisements</li>
            <li>We do not transmit your measurements, photos, or location data to any server</li>
            <li>We do not create user accounts</li>
          </ul>
        </section>

        <section>
          <h2>Data Storage &amp; Security</h2>
          <p className="mt-3 text-sm leading-relaxed">
            All app data (measurements, settings, screenshots) is stored locally on your device. We do not operate servers that store your data. If you delete the app, all locally stored data is permanently removed.
          </p>
        </section>

        <section>
          <h2>Children&apos;s Privacy</h2>
          <p className="mt-3 text-sm leading-relaxed">
            SurfacePro does not knowingly collect data from children under 13. The app does not require personal information to function.
          </p>
        </section>

        <section>
          <h2>Your Rights</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Since all data is stored locally on your device, you have full control:
          </p>
          <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
            <li><strong>Access:</strong> View all saved measurements in the app</li>
            <li><strong>Delete:</strong> Delete individual measurements or remove the app to delete all data</li>
            <li><strong>Export:</strong> Export your data as PDF, KML, or GPX at any time (Pro feature)</li>
          </ul>
        </section>

        <section>
          <h2>Changes to This Policy</h2>
          <p className="mt-3 text-sm leading-relaxed">
            We may update this Privacy Policy from time to time. Changes will be reflected in the &ldquo;Last updated&rdquo; date above and in app updates.
          </p>
        </section>

        <section>
          <h2>Contact</h2>
          <p className="mt-3 text-sm leading-relaxed">
            If you have questions about this Privacy Policy, please contact us at:{" "}
            <a href="mailto:contact@surfacepro.app" className="text-zinc-950 underline underline-offset-4 hover:text-zinc-700">
              contact@surfacepro.app
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
