# Roadmap

## Phase 1 – Frontend robust machen

- [x] Personalien bei jeder Eingabe in `localStorage` speichern, nicht erst bei «Weiter».
- [x] Beim Laden den letzten Stand vollständig wiederherstellen und die Wiederherstellung kurz anzeigen («Deine Eingaben sind noch da»).
- [x] Live-Scanner mit Kamera (`getUserMedia` + `BarcodeDetector`, Fallback ZXing). Foto-Scan und Eintippen als Rückfallebenen behalten.
- [x] ZXing lokal ausliefern statt von unpkg laden.
- [x] Offline-Fähigkeit nach dem ersten Laden (Service Worker oder alles inline).
- [x] Bestell-ID als UUID auf dem Gerät erzeugen, kurze lesbare Bestellnummer für den Kontrolltisch daraus ableiten.
- [x] Absenden mit Warteschlange: bei fehlendem Netz lokal behalten, automatisch erneut senden, Status klar anzeigen.
- [x] Konfiguration an einer Stelle (`CONFIG.endpoint`, Katalog-URL). Ohne Endpunkt Demo-Modus.
- [x] Katalog aus separater Datei laden (`app/katalog.json`), Beispielkatalog als Standard.
- [ ] Auf echten Geräten prüfen: iPhone Safari, Android Chrome, Samsung Internet (Kamera, Offline, Sperren).

## Phase 2 – Server

- [ ] `server/bestellung.php`: JSON annehmen, validieren, mit `flock` an CSV ausserhalb Webroot anhängen.
- [ ] Idempotenz über die Bestell-ID.
- [ ] Preise und Total mit `katalog.json` auf dem Server nachrechnen.
- [ ] Mail an die Organisatoren pro Bestellung.
- [ ] Einfacher Missbrauchsschutz (Grössenlimit, Rate-Limit, gemeinsames Token im Frontend).
- [ ] Export für Organisatoren: Summenliste pro Artikel und Grösse (für den Händler), Packliste pro Mitglied, Rechnungsliste.
- [ ] Anleitung für die Website-Betreuung (Upload, Ordnerrechte, Mailadresse, Löschung nach Abschluss).

## Phase 3 – Organisatoren

- [ ] Kontrolltisch-Ansicht: Bestellung per Nummer oder Name finden und als geprüft markieren.
- [x] Katalog aus der Händlerliste erzeugen (Excel → `katalog.json`), siehe `app/katalog.html`.

## Phase 4 – Tests und Einführung

- [ ] Lasttest: 100 Bestellungen parallel an den Server.
- [ ] Sperrtest: auf iPhone und Android erfassen, 30 Minuten sperren, weitermachen.
- [ ] Erkennung mit echten Adidas-Etiketten testen.
- [ ] Hauptprobe mit 5–10 Mitgliedern, darunter ältere.
- [ ] Plakat mit QR-Code und Hinweis «mit der normalen Kamera-App scannen».
- [ ] Datenschutzhinweis in der App, Löschkonzept.

## Offene Fragen

- Läuft die Vereinswebsite wirklich auf WordPress? PHP-Version, FTP-Zugang?
- Händlerliste mit GTIN, Artikel, Grösse, Preis anfordern.
- Datum der Anprobe.
- Wer erhält die Bestell-Mails, wer stellt Rechnung?
