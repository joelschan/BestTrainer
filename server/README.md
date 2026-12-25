# Server

Geplant: `bestellung.php` für das WordPress-Hosting des Vereins. Details und Anforderungen in `../CLAUDE.md` und `../docs/roadmap.md` (Phase 2).

## Schnittstelle, die die App erwartet

Aktiviert wird das Senden mit `CONFIG.endpoint` in `app/index.html`. Die App schickt pro Bestellung ein `POST` mit JSON:

```json
{
  "id": "9be803c5-76cc-4c43-b391-cc3f4b2d764e",
  "nummer": "FZJ-8NC",
  "erstellt": "2026-12-25T15:18:14.630Z",
  "person": {"vorname": "Test", "nachname": "Person", "email": "test@example.com", "telefon": ""},
  "positionen": [{"code": "2000203000003", "artikel": "Trainingshose", "groesse": "M", "preis": 59, "menge": 1}],
  "total": 59
}
```

| Antwort | Verhalten der App |
| --- | --- |
| Status 200 mit `{"ok": true, "id": "<gleiche ID>"}` | «Bestellung ist erfasst», Eintrag wird aus der Warteschlange gelöscht |
| Status 400, 413 oder 422 | Bestellung ungültig, Mitglied wird an den Kontrolltisch verwiesen |
| alles andere, auch Zeitüberschreitung nach 15 Sekunden | bleibt gespeichert und wird automatisch erneut gesendet |

Wichtig für den Server:

- Erst bestätigen, wenn die Bestellung sicher gespeichert ist.
- Dieselbe `id` kann mehrmals eintreffen, zum Beispiel wenn die Antwort verloren ging. Dann nichts doppelt speichern und trotzdem mit `ok` antworten.
- Preisen und Total aus der App nicht vertrauen, sondern mit `katalog.json` nachrechnen.
