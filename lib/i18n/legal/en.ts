/**
 * The legal pages. `body` is written in a small subset of Markdown: "## " and "### " headings, "- " list items, **bold** and
 * [links](address). Every other line is a paragraph. {name} is filled in by the page.
 */
export const legalEn = {
  updated: "Last updated: {date}",
  /** Shown on translated pages only. */
  note: "",
  privacy: {
    meta: {
      title: "Privacy Policy",
      description: "SurfacePro keeps your measurements on your phone. No account, no ads, no analytics. What the iPhone and Android apps access, and why.",
    },
    title: "Privacy.",
    tagline: "Your measurements stay on your phone.",
    points: [
      { name: "Account", value: "None" },
      { name: "Ads", value: "None" },
      { name: "Analytics and tracking in the app", value: "None" },
      { name: "Our servers", value: "None" },
    ],
    body: `
## Overview
SurfacePro (“we”, “our”, “the app”) is a surface measurement tool for iPhone and Android. This policy explains what the app accesses, how it is used, and your rights.

## Camera
- **Purpose:** measuring surfaces in augmented reality, using ARKit on iPhone and Google Play Services for AR on Android.
- **Storage:** the camera feed is processed in real time on your device. We do not record, transmit or store video.
- **Optional screenshots:** if you turn on screenshot capture in Settings, one screenshot is saved on your device with each measurement.

## Location
- **Purpose:** placing corners at real-world coordinates in GPS measurements and, if you choose, tagging AR measurements with a location.
- **Storage:** coordinates are stored on your device as part of saved measurements.
- **Control:** you can turn off location tagging for AR measurements in Settings. Walking a boundary needs location access.
- **Place names:** when you save a measurement that has a location, its coordinates are sent to the geocoding service of your phone’s system (Apple on iPhone, Google on Android) to look up the town and region.
- **Maps:** maps are shown with Apple Maps on iPhone and Google Maps on Android.

## Motion and sensors
The barometer, where available, is used for elevation and slope in GPS measurements. AR uses motion sensors to track surfaces. Elevation values are stored on your device with the measurement and are not sent to us.

## Measurements
- **Storage:** areas, perimeters, points and annotations are stored on your device. We cannot see them.
- **Export:** PDF, KML, GPX and CSV files are created on your device and shared only when you share them.
- **Map links:** if you choose Share Map Link, the shape’s coordinates are written into a link to geojson.io, a third-party map viewer. They are shared only when you send or open that link.
- **Recently Deleted:** deleted measurements stay on your device for {trashDays} days so you can restore them, then are removed.
- **Device backups:** if you back up your phone with Apple or Google, app data may be part of that backup.

## Purchases
Pro is a one-time in-app purchase processed by Apple through the App Store or by Google through Google Play. We do not receive or store payment details. The app checks your purchase with the store’s own service. No other purchase service is used.

## What we do not collect
- Your name, email address or other identifiers
- Analytics or advertising data
- Your measurements, photos or location. We do not run servers that could receive them.

## Services from Apple and Google
AR on Android runs on Google Play Services for AR (ARCore), which is provided by Google LLC and governed by the [Google Privacy Policy](https://policies.google.com/privacy). The same policy covers Google Maps and Google Play. Apple’s services are covered by the [Apple Privacy Policy](https://www.apple.com/legal/privacy/).

## This website
We do not use advertising cookies on surfacepro.app. We count visits with Repora (repora.ro). It receives the pages you open and the page you came from, how far you scroll, repeated clicks and errors on a page, clicks on the store buttons, which free tools you use, your screen width, and technical data such as your IP address and browser type.

- **Before you answer:** Repora runs from your first page on and keeps nothing on your device. It recognizes your browser by its IP address and type until the end of the day.
- **If you accept:** your browser keeps a random ID, so we can recognize later visits.
- **If you refuse:** Repora is blocked and the ID is deleted.
- **Changing your answer:** use “Cookie settings” at the bottom of every page. Only your browser remembers the answer.

The names and contents of files you open in the map tools, and what you type into the calculators, are not part of the statistics.

The site is hosted by Cloudflare, which handles technical data such as IP addresses to deliver pages. It also tells the page which country your IP address belongs to, so the page can show feet or meters and offer your language. We do not store it. If you choose a language, only your browser remembers it. The badge in the footer is loaded from webscore.now. The map tools open your files in the browser and never send them to us. Once you open a file or enter coordinates in the KML viewer or the Google Earth export, the map behind it is loaded from OpenStreetMap, which then receives your IP address and the part of the map you look at. Its [privacy policy](https://osmfoundation.org/wiki/Privacy_Policy) applies.

## Children
SurfacePro does not knowingly collect data from children under 13. The app does not need personal information to work.

## Your rights
- **Access:** view all saved measurements in the app.
- **Delete:** delete single measurements, or remove the app to delete everything stored on the device.
- **Export:** export measurements at any time with Pro.

## Changes
We may update this policy. The date at the top shows the latest version.

## Contact
Questions? Email [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Terms of Service",
      description: "Terms of Service for the SurfacePro measuring app on iPhone and Android: accuracy, the one-time Pro purchase, refunds and acceptable use.",
    },
    title: "Terms.",
    tagline: "Results are estimates, not a legal survey.",
    points: [
      { name: "Pro", value: "One payment, no subscription" },
      { name: "Refunds", value: "Through Apple or Google" },
      { name: "Governing law", value: "Romania" },
    ],
    body: `
## 1. Acceptance
By downloading, installing or using SurfacePro (“the app”), you agree to these Terms of Service. If you do not agree, do not use the app.

## 2. The service
SurfacePro is a surface measurement tool for iPhone and Android. It measures in two ways:
- **AR:** uses the camera and augmented reality to place measurement points.
- **GPS:** places points at real-world coordinates, by walking a boundary or by pinning a map.

## 3. Measurement accuracy
SurfacePro is a practical measurement aid, not a certified surveying instrument.
- Measurements are **estimates**. They vary with device hardware, conditions, lighting, surface type and GPS signal.
- AR accuracy depends on the device. LiDAR and depth sensing can improve it.
- GPS accuracy depends on satellite signal and may vary by several meters. Map imagery may be out of date or slightly offset.
- **Do not rely on SurfacePro for legal surveys, property boundaries, construction engineering, or any use where a measurement error could cause financial loss, property disputes or safety hazards.**
- For professional or legal purposes, consult a licensed surveyor.

## 4. In-app purchase

### Free
The free version includes up to {freePoints} points per shape and {freeSaves} saved measurements.

### Pro
- A single purchase unlocks all Pro features, including up to {proPoints} points per shape, unlimited saved measurements, several shapes in one measurement, folders, PDF, KML, GPX and CSV export, map links, distances between shapes and diagram annotations.
- There is no subscription and there are no recurring charges.
- The price is shown in the app before you buy.
- Payment is charged to your Apple or Google account when you confirm.
- The App Store and Google Play are separate. A purchase on one does not unlock Pro on the other.

### Refunds
Purchases are processed by the store you bought from, and refund requests go to that store: [Apple refunds](https://support.apple.com/118223) or [Google Play refunds](https://support.google.com/googleplay/answer/2479637).

## 5. Acceptable use
Use SurfacePro only for lawful purposes. You may not:
- Use the app to trespass or to measure property you do not have permission to access
- Reverse engineer, decompile or disassemble the app
- Redistribute, sublicense or resell the app or its content
- Use the app in any way that violates applicable laws or regulations

## 6. Intellectual property
SurfacePro, including its design, code, graphics and content, is owned by the developer and protected by copyright and intellectual property laws. You receive a limited, non-exclusive, non-transferable license to use the app for personal or professional measurement.

## 7. Privacy
Your use of SurfacePro is also governed by our [Privacy Policy](privacy). By using the app, you consent to the data practices described there.

## 8. Limitation of liability
To the maximum extent permitted by law:
- SurfacePro is provided “as is” without warranties of any kind, express or implied.
- We do not warrant that measurements will be accurate, complete or error-free.
- We are not liable for any damages arising from your use of or inability to use the app, including direct, indirect, incidental or consequential damages.
- Our total liability shall not exceed the amount you paid for the app in the 12 months before the claim.

## 9. Indemnification
You agree to indemnify and hold harmless the developer from any claims, losses or damages arising from your use of SurfacePro, including any reliance on measurements provided by the app.

## 10. Termination
We may terminate or suspend your access to the app at any time, without prior notice, for conduct that we believe violates these Terms or is harmful to other users or the app.

## 11. Changes
We may update these Terms from time to time. Continued use of the app after changes means you accept the new terms. Material changes will be communicated through app updates.

## 12. Governing law
These Terms are governed by the laws of Romania, without regard to conflict of law provisions.

## 13. Store terms
On iPhone, your use is also subject to Apple’s [Standard End User License Agreement](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/). On Android, the [Google Play Terms of Service](https://play.google.com/about/play-terms/) also apply.

## 14. Contact
Questions? Email [{email}](mailto:{email}).
`,
  },
};

export type LegalDict = typeof legalEn;
