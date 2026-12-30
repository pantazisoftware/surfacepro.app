import type { LegalDict } from "./en";

export const legalDe: LegalDict = {
  updated: "Zuletzt aktualisiert: {date}",
  note: "Dies ist eine Übersetzung. Weicht sie von der englischen Fassung ab, gilt die englische Fassung:",
  privacy: {
    meta: {
      title: "Datenschutzerklärung",
      description: "SurfacePro speichert Ihre Messungen auf Ihrem Gerät. Ohne Konto, Werbung und Nutzungsanalyse. Worauf die Apps für iPhone und Android zugreifen und warum.",
    },
    title: "Datenschutz.",
    tagline: "Ihre Messungen bleiben auf Ihrem Gerät.",
    points: [
      { name: "Benutzerkonten", value: "Keine" },
      { name: "Werbung", value: "Keine" },
      { name: "Analyse und Tracking in der App", value: "Keine" },
      { name: "Eigene Server", value: "Keine" },
    ],
    body: `
## Überblick
SurfacePro („wir“, „unser“, „die App“) ist ein Werkzeug zum Messen von Flächen für iPhone und Android. Diese Datenschutzerklärung erläutert, worauf die App zugreift, wie die Daten verwendet werden und welche Rechte Sie haben.

## Kamera
- **Zweck:** Messen von Flächen in Augmented Reality, mit ARKit auf dem iPhone und den Google Play-Diensten für AR auf Android.
- **Speicherung:** Das Kamerabild wird in Echtzeit auf Ihrem Gerät verarbeitet. Wir zeichnen kein Video auf, übertragen keines und speichern keines.
- **Optionale Screenshots:** Wenn Sie die Aufnahme von Screenshots unter „Settings“ (Einstellungen) aktivieren, wird mit jeder Messung ein Screenshot auf Ihrem Gerät gespeichert.

## Standort
- **Zweck:** Setzen von Ecken an realen Koordinaten bei GPS-Messungen und, wenn Sie dies wünschen, Verknüpfen von AR-Messungen mit einem Standort.
- **Speicherung:** Koordinaten werden als Teil der gespeicherten Messungen auf Ihrem Gerät gespeichert.
- **Kontrolle:** Sie können die Standortangabe für AR-Messungen unter „Settings“ (Einstellungen) deaktivieren. Zum Abgehen einer Grenze ist der Zugriff auf den Standort erforderlich.
- **Ortsnamen:** Wenn Sie eine Messung mit Standort speichern, werden deren Koordinaten an den Geocoding-Dienst des Betriebssystems Ihres Geräts gesendet (Apple auf dem iPhone, Google auf Android), um Ort und Region zu ermitteln.
- **Karten:** Karten werden auf dem iPhone mit Apple Karten und auf Android mit Google Maps angezeigt.

## Bewegung und Sensoren
Das Barometer wird, sofern vorhanden, bei GPS-Messungen für Höhe und Gefälle verwendet. AR nutzt Bewegungssensoren, um Flächen zu erfassen. Höhenwerte werden mit der Messung auf Ihrem Gerät gespeichert und nicht an uns gesendet.

## Messungen
- **Speicherung:** Flächen, Umfänge, Punkte und Anmerkungen werden auf Ihrem Gerät gespeichert. Wir können sie nicht einsehen.
- **Export:** PDF-, KML-, GPX- und CSV-Dateien werden auf Ihrem Gerät erstellt und nur weitergegeben, wenn Sie sie teilen.
- **Kartenlinks:** Wenn Sie „Share Map Link“ (Kartenlink teilen) wählen, werden die Koordinaten der Fläche in einen Link zu geojson.io geschrieben, einem Kartendienst eines Drittanbieters. Sie werden nur weitergegeben, wenn Sie diesen Link senden oder öffnen.
- **„Recently Deleted“ (Zuletzt gelöscht):** Gelöschte Messungen bleiben {trashDays} Tage auf Ihrem Gerät, damit Sie sie wiederherstellen können. Danach werden sie entfernt.
- **Gerätebackups:** Wenn Sie Ihr Gerät bei Apple oder Google sichern, können App-Daten Teil dieses Backups sein.

## Käufe
Pro ist ein einmaliger In-App-Kauf, der von Apple über den App Store oder von Google über Google Play abgewickelt wird. Wir erhalten und speichern keine Zahlungsdaten. Die App prüft Ihren Kauf über den eigenen Dienst des jeweiligen Stores. Ein anderer Kaufdienst wird nicht verwendet.

## Was wir nicht erheben
- Ihren Namen, Ihre E-Mail-Adresse oder andere Kennungen
- Analyse- oder Werbedaten
- Ihre Messungen, Fotos oder Ihren Standort. Wir betreiben keine Server, die diese Daten empfangen könnten.

## Dienste von Apple und Google
AR auf Android nutzt die Google Play-Dienste für AR (ARCore). Sie werden von Google LLC bereitgestellt und unterliegen der [Datenschutzerklärung von Google](https://policies.google.com/privacy). Diese gilt auch für Google Maps und Google Play. Für die Dienste von Apple gilt die [Datenschutzrichtlinie von Apple](https://www.apple.com/legal/privacy/).

## Diese Website
Auf surfacepro.app verwenden wir keine Werbe-Cookies. Besuche zählen wir mit Repora (repora.ro). Repora erhält die Seiten, die Sie öffnen, und die Seite, von der Sie kommen, wie weit Sie scrollen, wiederholte Klicks und Fehler auf einer Seite, Klicks auf die Store-Buttons, welche kostenlosen Werkzeuge Sie nutzen, die Breite Ihres Bildschirms sowie technische Daten wie Ihre IP-Adresse und den Browsertyp.

- **Bevor Sie antworten:** Repora läuft ab der ersten Seite und speichert nichts auf Ihrem Gerät. Bis zum Ende des Tages erkennt es Ihren Browser an IP-Adresse und Typ.
- **Wenn Sie zustimmen:** Ihr Browser speichert eine zufällige Kennung, damit wir spätere Besuche erkennen.
- **Wenn Sie ablehnen:** Repora wird blockiert und die Kennung gelöscht.
- **Antwort ändern:** über „Cookie-Einstellungen“ am Ende jeder Seite. Ihre Antwort merkt sich nur Ihr Browser.

Namen und Inhalte der Dateien, die Sie in den Kartenwerkzeugen öffnen, und Ihre Eingaben in den Rechnern sind nicht Teil der Statistik.

Die Website wird von Cloudflare gehostet. Cloudflare verarbeitet technische Daten wie IP-Adressen, um die Seiten auszuliefern. Cloudflare teilt der Seite außerdem mit, zu welchem Land Ihre IP-Adresse gehört, damit die Seite Fuß oder Meter anzeigen und Ihre Sprache anbieten kann. Wir speichern diese Angabe nicht. Wenn Sie eine Sprache wählen, merkt sie sich nur Ihr Browser. Das Siegel in der Fußzeile wird von webscore.now geladen. Die Kartenwerkzeuge öffnen Ihre Dateien im Browser und senden sie nie an uns. Sobald Sie im KML-Viewer oder im Google-Earth-Export eine Datei öffnen oder Koordinaten eingeben, wird die Karte dahinter von OpenStreetMap geladen. OpenStreetMap erhält dabei Ihre IP-Adresse und den Kartenausschnitt, den Sie ansehen. Es gilt die [Datenschutzerklärung von OpenStreetMap](https://osmfoundation.org/wiki/Privacy_Policy).

## Kinder
SurfacePro erhebt wissentlich keine Daten von Kindern unter 13 Jahren. Die App benötigt keine personenbezogenen Daten, um zu funktionieren.

## Ihre Rechte
- **Einsicht:** Sie können alle gespeicherten Messungen in der App ansehen.
- **Löschung:** Sie können einzelne Messungen löschen oder die App entfernen, um alles auf dem Gerät Gespeicherte zu löschen.
- **Export:** Mit Pro können Sie Messungen jederzeit exportieren.

## Änderungen
Wir können diese Datenschutzerklärung aktualisieren. Das Datum am Anfang der Seite gibt den Stand der neuesten Fassung an.

## Kontakt
Haben Sie Fragen? Schreiben Sie an [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Nutzungsbedingungen",
      description: "Nutzungsbedingungen der Mess-App SurfacePro für iPhone und Android: Genauigkeit, einmaliger Kauf von Pro, Erstattungen und zulässige Nutzung.",
    },
    title: "Bedingungen.",
    tagline: "Schätzwerte, keine amtliche Vermessung.",
    points: [
      { name: "Pro", value: "Einmal zahlen, kein Abo" },
      { name: "Erstattungen", value: "Über Apple oder Google" },
      { name: "Geltendes Recht", value: "Rumänien" },
    ],
    body: `
## 1. Zustimmung
Indem Sie SurfacePro („die App“) herunterladen, installieren oder nutzen, stimmen Sie diesen Nutzungsbedingungen zu. Wenn Sie nicht zustimmen, nutzen Sie die App nicht.

## 2. Der Dienst
SurfacePro ist ein Werkzeug zum Messen von Flächen für iPhone und Android. Die App misst auf zwei Arten:
- **AR:** nutzt die Kamera und Augmented Reality, um Messpunkte zu setzen.
- **GPS:** setzt Punkte an realen Koordinaten, durch Abgehen einer Grenze oder durch Pins auf einer Karte.

## 3. Messgenauigkeit
SurfacePro ist eine praktische Messhilfe und kein zertifiziertes Vermessungsinstrument.
- Messungen sind **Schätzwerte**. Sie hängen von Gerät, Bedingungen, Licht, Art der Oberfläche und GPS-Signal ab.
- Die Genauigkeit von AR hängt vom Gerät ab. LiDAR und Tiefenmessung können sie verbessern.
- Die Genauigkeit von GPS hängt vom Satellitensignal ab und kann um mehrere Meter schwanken. Kartenbilder können veraltet oder leicht verschoben sein.
- **Verlassen Sie sich nicht auf SurfacePro bei amtlichen Vermessungen, Grundstücksgrenzen, bautechnischen Planungen oder anderen Verwendungen, bei denen ein Messfehler zu finanziellen Verlusten, Grundstücksstreitigkeiten oder Sicherheitsrisiken führen könnte.**
- Wenden Sie sich für berufliche oder rechtliche Zwecke an ein zugelassenes Vermessungsbüro.

## 4. In-App-Kauf

### Kostenlos
Die kostenlose Version umfasst bis zu {freePoints} Punkte pro Fläche und {freeSaves} gespeicherte Messungen.

### Pro
- Ein einmaliger Kauf schaltet alle Pro-Funktionen frei, darunter bis zu {proPoints} Punkte pro Fläche, unbegrenzt viele gespeicherte Messungen, mehrere Flächen in einer Messung, Ordner, Export als PDF, KML, GPX und CSV, Kartenlinks, Abstände zwischen Flächen und Anmerkungen in Zeichnungen.
- Es gibt kein Abonnement und keine wiederkehrenden Kosten.
- Der Preis wird vor dem Kauf in der App angezeigt.
- Die Zahlung wird Ihrem Apple- oder Google-Konto belastet, wenn Sie den Kauf bestätigen.
- App Store und Google Play sind getrennt. Ein Kauf in einem Store schaltet Pro im anderen nicht frei.

### Erstattungen
Käufe werden von dem Store abgewickelt, in dem Sie gekauft haben. Anträge auf Erstattung richten Sie an diesen Store: [Erstattungen bei Apple](https://support.apple.com/118223) oder [Erstattungen bei Google Play](https://support.google.com/googleplay/answer/2479637).

## 5. Zulässige Nutzung
Nutzen Sie SurfacePro nur für rechtmäßige Zwecke. Es ist Ihnen nicht gestattet:
- die App zu nutzen, um fremde Grundstücke unbefugt zu betreten oder Grundstücke zu messen, für die Sie keine Zutrittserlaubnis haben
- die App zurückzuentwickeln, zu dekompilieren oder zu disassemblieren
- die App oder ihre Inhalte weiterzuverbreiten, unterzulizenzieren oder weiterzuverkaufen
- die App auf eine Weise zu nutzen, die gegen geltende Gesetze oder Vorschriften verstößt

## 6. Geistiges Eigentum
SurfacePro einschließlich Design, Code, Grafiken und Inhalten ist Eigentum des Entwicklers und durch das Urheberrecht und Gesetze zum Schutz geistigen Eigentums geschützt. Sie erhalten eine beschränkte, nicht ausschließliche, nicht übertragbare Lizenz, die App für private oder berufliche Messungen zu nutzen.

## 7. Datenschutz
Für Ihre Nutzung von SurfacePro gilt auch unsere [Datenschutzerklärung](privacy). Durch die Nutzung der App stimmen Sie dem dort beschriebenen Umgang mit Daten zu.

## 8. Haftungsbeschränkung
Im größtmöglichen gesetzlich zulässigen Umfang gilt:
- SurfacePro wird „wie besehen“ bereitgestellt, ohne ausdrückliche oder stillschweigende Gewährleistung jeglicher Art.
- Wir gewährleisten nicht, dass Messungen genau, vollständig oder fehlerfrei sind.
- Wir haften nicht für Schäden, die aus der Nutzung der App oder der Unmöglichkeit ihrer Nutzung entstehen, einschließlich direkter und indirekter Schäden, Neben- und Folgeschäden.
- Unsere Gesamthaftung übersteigt nicht den Betrag, den Sie in den 12 Monaten vor dem Anspruch für die App gezahlt haben.

## 9. Freistellung
Sie verpflichten sich, den Entwickler von allen Ansprüchen, Verlusten oder Schäden freizustellen und schadlos zu halten, die aus Ihrer Nutzung von SurfacePro entstehen. Dies gilt auch, wenn Sie sich auf Messungen der App verlassen haben.

## 10. Beendigung
Wir können Ihren Zugang zur App jederzeit und ohne vorherige Ankündigung beenden oder aussetzen, wenn Ihr Verhalten nach unserer Auffassung gegen diese Bedingungen verstößt oder anderen Nutzern oder der App schadet.

## 11. Änderungen
Wir können diese Bedingungen von Zeit zu Zeit aktualisieren. Wenn Sie die App nach Änderungen weiter nutzen, akzeptieren Sie die neuen Bedingungen. Wesentliche Änderungen werden über App-Updates mitgeteilt.

## 12. Geltendes Recht
Diese Bedingungen unterliegen dem Recht Rumäniens, ohne Berücksichtigung kollisionsrechtlicher Bestimmungen.

## 13. Bedingungen der Stores
Auf dem iPhone unterliegt Ihre Nutzung auch der [Standard-Endbenutzer-Lizenzvereinbarung](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) von Apple. Auf Android gelten zusätzlich die [Nutzungsbedingungen von Google Play](https://play.google.com/about/play-terms/).

## 14. Kontakt
Haben Sie Fragen? Schreiben Sie an [{email}](mailto:{email}).
`,
  },
};
