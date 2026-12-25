# Mitgelieferte Abhängigkeiten

Alles liegt lokal, damit die App ohne CDN und nach dem ersten Laden auch offline funktioniert.

| Ordner | Inhalt | Version | Lizenz |
| --- | --- | --- | --- |
| `zxing/` | Barcode-Leser für Geräte ohne `BarcodeDetector` (npm-Paket `zxing-wasm`, `dist/iife/reader/index.js` und `dist/reader/zxing_reader.wasm`) | 3.1.9 | MIT, enthält ZXing-C++ (Apache-2.0) |
| `fonts/` | Barlow und Barlow Condensed (npm-Pakete `@fontsource/barlow` und `@fontsource/barlow-condensed`, Zeichensatz «latin») | – | SIL OFL 1.1 |

Nach einem Update einer Datei `VERSION` in `../sw.js` erhöhen, sonst behalten Geräte die alte Fassung.
