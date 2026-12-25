# Vereinsbekleidung – Bestell-App

Mitglieder scannen bei der Anprobe die Barcodes der passenden Teile und erhalten eine Bestellliste mit Gesamtsumme. Die Rechnung folgt separat.

- **App:** `app/index.html` (statisch, ohne Build-Schritt, immer den ganzen Ordner `app/` hochladen)
- **Artikelliste vorbereiten:** `app/katalog.html` (Excel → `katalog.json`)
- **Testversion auf dem Handy:** wird bei jedem Push auf `main` über GitHub Pages veröffentlicht. URL: https://joelschan.github.io/BestTrainer/
- **Kontext für Claude Code:** `CLAUDE.md`
- **Konzept und Entscheide:** `docs/konzept.md`
- **Nächste Schritte:** `docs/roadmap.md`

## Lokal starten

```bash
python3 -m http.server -d app 8000
```

Dann `http://localhost:8000` öffnen.
