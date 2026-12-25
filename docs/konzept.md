# Konzept und Entscheide

Stand: 22. Dezember 2026. Zusammenfassung der Vorabklärungen im Chat mit Claude.

## Ausgangslage

- Sportverein mit rund 500 Mitgliedern beschafft eine neue Generation Vereinsbekleidung.
- Lieferant: Adidas über einen Teamsport-Händler. Der Händler bietet **keinen** eigenen Vereinsshop an.
- Sortiment: rund 30 Artikel, jeweils in verschiedenen Grössen.
- Bisher: Anprobe, Bestellung auf Papier, danach Zusammensuchen, Bereitstellen und nachträgliches Digitalisieren. Aufwändig und fehleranfällig.
- Ziel: vollständig digital, möglichst wenig Gesamtaufwand für den Verein, auch für Seniorinnen und Senioren einfach.

## Geprüfte Varianten

| Variante | Vorteile | Nachteile | Stand |
| --- | --- | --- | --- |
| Shop eines Zahlungsanbieters (z. B. Payrexx) | Warenkorb, Bezahlung per TWINT/Karte, kein Eigenbau | Gebühren ca. 1.3–2.5 % pro Zahlung, externe Abhängigkeit | verworfen zugunsten Eigenbau |
| Vereinsshop über Spezialanbieter (z. B. Fan12) | oft gratis für den Verein | muss zum Adidas-Händler passen | nicht weiterverfolgt |
| Microsoft Forms | keine Zusatzkosten, Excel-Export | bei 30 Artikeln lang, kein Warenkorb, kein Gesamtpreis | Plan B |
| WooCommerce auf der Vereinswebsite (WordPress) | alles an einem Ort, Bezahlung integriert | Einrichtung und Betreuung nötig | Alternative |
| **Eigene Scan-Web-App** | passt zur Anprobe, Grösse kommt aus dem Barcode, gemeinsame Kontrolle am Tisch | Eigenentwicklung, Bezahlung separat | **gewählt** |

## Entscheide

- **Hybrid:** Anprobe bleibt physisch, Bestellung digital vor Ort per Handy oder Tablet.
- **Barcodes der Händler-Etiketten nutzen:** Anprobemuster gibt es in allen Grössen, die Etiketten mit Barcode sind dran. Jeder Barcode (EAN/GTIN) steht für Artikel und Grösse. Die Zuordnung Barcode → Artikel, Grösse, Preis liefert der Händler als Liste.
- **Bezahlung:** Die App zeigt nur die Summe. Danach manuelle Rechnungsstellung durch die Organisatoren.
- **Kontrolle:** Mitglied zeigt Bestellnummer am Kontrolltisch, Liste wird gemeinsam geprüft.
- **Hosting:** Die Vereinswebsite läuft vermutlich auf WordPress (noch bestätigen). Die App wird als eigene statische Seite hochgeladen (z. B. `/bestellung/`), nicht in einen WordPress-Block kopiert. Für das Speichern der Bestellungen ein kleines PHP-Skript auf demselben Server. Eine Person im Verein betreut die Website technisch.

## Prototyp (Stand Dezember 2026)

`app/index.html`:

- Drei Schritte: Angaben, Scannen, Prüfen, danach Bestätigung mit Bestellnummer.
- Scannen mit der Live-Kamera. Erkennung mit `BarcodeDetector` oder ZXing als Fallback. Foto des Etiketts und Nummer eintippen als Alternativen.
- Liste mit Grössen- und Mengenänderung, Total, Hinweis «Rechnung folgt».
- Jede Eingabe wird sofort auf dem Gerät gespeichert, die App läuft nach dem ersten Laden offline.
- Bestell-ID (UUID) vom Gerät, daraus eine sechsstellige Bestellnummer wie `K7M-4QX` ohne leicht verwechselbare Zeichen.
- Warteschlange für das Senden ist eingebaut. Solange der Server fehlt, läuft die App als Testversion und versendet nichts.
- Artikelliste in `app/katalog.json`, vorbereitet mit `app/katalog.html`. Mitglieder können sie nicht ändern.

Bekannte Lücken: siehe `docs/roadmap.md`.

## Robustheit (Analyse)

- **Last:** 50–100 gleichzeitige Nutzer sind unkritisch. Die App wird einmal geladen, der Server bekommt nur beim Absenden eine kleine Anfrage. CSV-Schreiben mit `flock` sperren.
- **Weggelegtes Handy:** grösstes Risiko, weil Tabs aus dem Speicher geworfen werden. Lösung: Speichern bei jeder Eingabe, Wiederherstellen beim Laden, keine Sitzungen.
- **QR-Scanner-Apps und privater Modus:** Mini-Browser mancher Scanner-Apps verwerfen den Speicher. Auf dem Plakat empfehlen, mit der normalen Kamera-App zu scannen.
- **Netz vor Ort:** Empfang in der Halle vorher prüfen, wenn möglich Gäste-WLAN. App offline-fähig machen, Absenden mit Warteschlange.
- **Duplikate:** Bestell-ID auf dem Gerät erzeugen, Server idempotent.
