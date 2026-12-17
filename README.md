# projekt-website

![Website CI](https://github.com/fiw-softwareentwicklungsprojekt-team3/projekt-website/actions/workflows/website.yml/badge.svg)

Statische Projektwebsite für den **HTW Studyplanner** im Modul **B34.1 Softwareentwicklungsprojekt** (WiSe 2026/27, Team 3, Frauenstudiengang Informatik und Wirtschaft an der HTW Berlin).

- [Zum GitHub-Wiki (Struktur, Workflow & Deployment)](https://github.com/fiw-softwareentwicklungsprojekt-team3/projekt-website/wiki)
- [Frontend-Repository (`projekt-frontend`)](https://github.com/fiw-softwareentwicklungsprojekt-team3/projekt-frontend)
- [Backend-Repository (`projekt-backend`)](https://github.com/fiw-softwareentwicklungsprojekt-team3/projekt-backend)

## Lokal ansehen

Die Website nutzt reines HTML5, CSS3 und Vanilla JavaScript ohne Build-Schritt und ohne externe CDN-Abhängigkeiten:

1. `index.html` direkt im Browser öffnen, oder
2. über einen einfachen lokalen Webserver starten:

```bash
python3 -m http.server 8081
```

Danach `http://localhost:8081` im Browser aufrufen.

## Hinweise für Entwicklung & Hosting

- Alle internen Verweise nutzen relative Pfade (`./...`), damit die Website sowohl lokal als auch in einem Unterverzeichnis auf `fiwprojekte.f4.htw-berlin.de` funktioniert.
- Vor jedem Commit oder Pull Request prüft die GitHub-Actions-CI automatisch JavaScript-Syntax, relative Pfade, lokale Assets und verwendete DOM-IDs.
