# Gemeinde Eigeltingen – Informationsportal

Eine responsive, deutschsprachige Informationswebsite für das Roblox-Community-Projekt **Gemeinde Eigeltingen**. Die Seite läuft statisch über GitHub Pages – ohne Railway, eigenen Server oder Backend.

## Website
Nach Aktivierung von GitHub Pages ist die Seite unter folgender Adresse erreichbar:
https://buhntech-dev.github.io/Gemeind-Eigeltingen/

## GitHub Pages aktivieren
1. Im Repository **Settings → Pages** öffnen.
2. Unter **Build and deployment** die Quelle **Deploy from a branch** auswählen.
3. Branch **main** und Ordner **/(root)** wählen und speichern.
4. Auf den abgeschlossenen Pages-Deployment warten.

## Inhalte pflegen

### Leaks, Neuigkeiten und Medien

Der Bereich **Leaks & Neuigkeiten** sammelt automatisch alle Medien aus `assets` und Textmeldungen aus `data/leaks.json`. Besucher können nach Bildern, Videos und Neuigkeiten filtern und die Einträge durchsuchen. Die Kennzahlen auf der Startseite werden aus den tatsächlich geladenen Einträgen berechnet.

### Bilder und Videos
1. Öffne den Ordner [assets](https://github.com/buhntech-dev/Gemeind-Eigeltingen/tree/main/assets).
2. Klicke **Add file → Upload files**.
3. Lade Bilder oder Videos hoch und bestätige mit **Commit changes**.
4. Die Medien erscheinen automatisch im Bereich „Einblicke in das Projekt“.

Unterstützte Formate:
- Bilder: PNG, JPG/JPEG, GIF, WEBP, AVIF, SVG
- Videos: MP4, WEBM, MOV, M4V, OGV

Der Galerie-Titel wird aus dem Dateinamen gebildet. Beispiel: `Neues-Rathaus.jpg`.

### Neuigkeiten
Bearbeite `data/leaks.json`. Beispiel:
```json
[
  {
    "title": "Neue Bauphase",
    "description": "Die nächste Bauphase startet.",
    "date": "16.12.2026"
  }
]
```

## Roblox-Spiel
https://www.roblox.com/de/games/121565279887842/Gemeinde-Eigeltingen

## Wichtige Hinweise
- Dies ist eine Website zum Roblox-Community-Projekt und keine Website der realen Gemeinde Eigeltingen oder ihrer Verwaltung.
- Die Website ist öffentlich. GitHub Pages bietet kein Backend, keinen echten Roblox-Login und keine privaten Rollen oder Uploadrechte.
- Medien werden über die öffentliche GitHub-API aus dem Assets-Ordner geladen. GitHub-API-Limits können die Aktualisierung beeinflussen.
