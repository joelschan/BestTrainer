# Vereinsbekleidung – Bestell-App

Web-App, mit der die rund 500 Mitglieder eines Sportvereins die neue Vereinsbekleidung (Adidas, über einen Teamsport-Händler) bei einer Anprobe selbst bestellen. Mitglieder scannen mit dem Handy die Barcodes der Anprobeteile, die passen, und erhalten eine Einkaufsliste mit Gesamtsumme. Bezahlt wird nicht in der App: Die Organisatoren stellen danach manuell Rechnung.

Ausführlicher Hintergrund und alle bisherigen Entscheide: `docs/konzept.md`. Offene Arbeit: `docs/roadmap.md`.

## Ablauf für Mitglieder

1. QR-Code am Anlass scannen, die App öffnet sich im Browser (kein Login, keine App-Installation).
2. Personalien erfassen: Vorname, Nachname, E-Mail, Telefon (freiwillig).
3. Teile anprobieren. Passt ein Teil, wird der Barcode auf dessen Etikett gescannt. Der Barcode (EAN/GTIN) ist pro Artikel und Grösse eindeutig, die Grösse ergibt sich also aus dem Scan.
4. Liste prüfen (Grösse und Menge anpassbar), Total sehen, Bestellung abschliessen.
5. Bestellnummer am Kontrolltisch zeigen, Organisatoren prüfen die Liste gemeinsam mit dem Mitglied.

## Harte Anforderungen

- **Einfach:** Muss auch für Seniorinnen und Senioren bedienbar sein. Grosse Schrift (min. 18px Grundschrift), Touch-Ziele min. 48px, ein Schritt pro Ansicht, klare Rückmeldungen.
- **Keine verlorenen Eingaben:** 50–100 Personen nutzen die App gleichzeitig über 30–60 Minuten. Handys werden zwischendurch bis 30 Minuten weggelegt. iOS und Android werfen Tabs dann oft aus dem Speicher. Deshalb: jede Eingabe sofort in `localStorage` speichern und beim Neuladen den letzten Stand (Schritt, Personalien, Liste) wiederherstellen. Kein Login, keine Server-Sitzung, nichts darf ablaufen.
- **Schlechtes Netz:** Turnhallen haben oft schwachen Empfang. Nach dem ersten Laden muss die App offline funktionieren (alle Abhängigkeiten selbst ausliefern, keine CDNs). Absenden mit Warteschlange und automatischer Wiederholung. «Erfasst» erst anzeigen, wenn der Server bestätigt hat.
- **Keine Duplikate:** Bestell-ID (UUID) wird auf dem Gerät erzeugt. Der Server behandelt wiederholte Sendungen mit derselben ID idempotent.
- **Alle Geräte:** iPhone Safari (kein `BarcodeDetector` → Fallback ZXing), Android Chrome, Samsung Internet. Nummer eintippen bleibt immer als Rückfallebene. Für Mitglieder ohne Smartphone gibt es Tablets mit Helfern («Neue Bestellung» setzt alles für die nächste Person zurück).
- **Datenschutz (revDSG):** Nur nötige Personendaten erheben. Bestelldaten nie öffentlich abrufbar (ausserhalb Webroot oder per `.htaccess` gesperrt). Löschung nach Abschluss der Bestellung. Keine echten Personendaten und keine echten Bestellungen ins Repo committen.

## Architektur

- `app/` – Frontend, statische Dateien ohne Build-Schritt (Vanilla JS, Inline-CSS). Bleibt bewusst einfach, damit die Website-Betreuung den Ordner per FTP hochladen kann.
  - `index.html` – die Bestell-App. Einstellungen stehen oben im Skript in `CONFIG`.
  - `katalog.json` – Artikelliste, zentral für alle Geräte.
  - `katalog.html` – Hilfsseite für Organisatoren: prüft die Händlerliste aus Excel und erzeugt `katalog.json`. Ändert selbst nichts an der App.
  - `sw.js` – Offline-Speicher. Nach einer Änderung in `vendor/` dort `VERSION` erhöhen.
  - `vendor/` – Schriften und Barcode-Leser (ZXing), lokal ausgeliefert.
- `server/` – geplant: `bestellung.php` auf dem bestehenden WordPress-Hosting des Vereins. Nimmt Bestellungen als JSON entgegen, schreibt mit `flock` in eine CSV-Datei ausserhalb des Webroots, ist idempotent über die Bestell-ID und schickt den Organisatoren eine Mail.
- Artikelkatalog: Liste vom Händler mit Barcode, Artikel, Grösse, Preis. Bis die echte Liste da ist, enthält `katalog.json` Beispieldaten (`"demo": true`, Codes mit Präfix `20`, gültige EAN-13-Prüfziffer).
- Warteschlange: Jede nicht bestätigte Bestellung liegt unter eigenem Schlüssel (`vb-senden-<ID>`) in `localStorage`. Format und erwartete Antworten: `server/README.md`.
- Ohne konfigurierten Server-Endpunkt läuft die App im Demo-Modus: Absenden wird nur simuliert. So funktioniert sie auch auf GitHub Pages.

## Testen auf dem Smartphone

Jeder Push auf `main` wird über `.github/workflows/pages.yml` auf GitHub Pages veröffentlicht (Ordner `app/`). Die URL lautet https://joelschan.github.io/BestTrainer/. GitHub Pages läuft über HTTPS, deshalb funktioniert dort auch der Kamerazugriff. Nach einer Änderung immer pushen und auf einem echten Gerät prüfen, Barcode-Erkennung am besten mit einem echten Etikett.

Lokal: `python3 -m http.server -d app 8000`. Für Kamera-Tests auf dem Handy im lokalen Netz braucht es HTTPS, daher lieber über Pages testen.

## Konventionen

- Sprache der Oberfläche und der Doku: Deutsch, Schweizer Rechtschreibung (ss statt ß).
- Anführungszeichen in Texten: «» (Guillemets), nie "".
- Strichpunkte in Texten nur in Ausnahmefällen.
- Beträge als `CHF 79.00`.
- Werte aus Katalog und Eingaben nie als HTML einsetzen: `textContent` oder `esc()` verwenden.
- Vor jedem Commit: Skript-Syntax prüfen (z. B. Inline-Skript extrahieren und `node --check`).
