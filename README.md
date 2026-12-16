# Gemeinde Eigeltingen – Leak-Portal

Statische Website für GitHub Pages – kein weiterer Hoster und kein Backend.

## GitHub Pages aktivieren
1. Im Repository **Settings → Pages** öffnen.
2. Bei **Build and deployment** die Quelle **Deploy from a branch** auswählen.
3. Branch **main** und Ordner **/(root)** wählen und speichern.
4. Danach ist die Seite normalerweise unter https://buhntech-dev.github.io/Gemeind-Eigeltingen/ erreichbar.

## Bilder und Videos hochladen
1. Öffne den Ordner **assets**: https://github.com/buhntech-dev/Gemeind-Eigeltingen/tree/main/assets
2. Klicke **Add file → Upload files**.
3. Ziehe deine Bilder/Videos hinein und klicke **Commit changes**.
4. Die Dateien werden automatisch in der Galerie angezeigt. Ein eigener Eintrag in einer JSON-Datei ist für Medien nicht nötig.

Erkannte Formate:
- Bilder: PNG, JPG/JPEG, GIF, WEBP, AVIF, SVG
- Videos: MP4, WEBM, MOV, M4V, OGV

Der Titel wird automatisch aus dem Dateinamen gebildet. Benenne Dateien am besten zum Beispiel `Neues-Rathaus.jpg` oder `Fahrzeug-Test.mp4`.

## Neuigkeiten mit Text
Für reine Text-News kannst du `data/leaks.json` bearbeiten und Einträge hinzufügen:
```json
[
  {
    "title": "Neue Bauphase",
    "description": "Die nächste Bauphase startet.",
    "date": "16.12.2026",
    "type": "news"
  }
]
```

## Roblox-Spiel
https://www.roblox.com/de/games/121565279887842/Gemeinde-Eigeltingen

## Hinweise
- Die Website und alle Inhalte in diesem öffentlichen Repository sind öffentlich sichtbar.
- Es gibt keinen Roblox-Login und keine privaten Zugriffsrechte. GitHub Pages ist eine statische Hosting-Plattform.
- GitHub-API-Limits können beeinflussen, wie schnell die Dateiliste geladen wird.
