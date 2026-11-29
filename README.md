# Portfolio newneed.de (Editorial · Hell und Dunkel · DE/EN)

Statische Seite ohne Build-Schritt für GitHub Pages: HTML, CSS und etwas JavaScript.
Schriften (Instrument Serif, Geist, Inter, IBM Plex Mono) liegen lokal in `fonts/` – keine Verbindung zu Drittanbietern.
Gestaltung 1:1 aus Figma „CV 2026“, Seite „Website editorial“ (Responsive 390/1280, Hell und Dunkel).

```
.
├── css/        tokens.css (Grund-Tokens) · site.css (Seite, Schalterleiste, Navigation, Zugangsmaske) · editorial.css (Gestaltung, Hell/Dunkel)
├── js/         theme.js (Hell/Dunkel) · site.js (Sprachschalter, E-Mail) · editorial.js (Bewegung, Hochzählen, Scroll-Bühne) · gate.js (Zugang, Arbeiten, Videos)
├── fonts/      woff2 + Lizenzen
├── img/        Porträt · arbeiten/ (Bilder der öffentlichen Arbeit 01)
├── media/      öffentliche Videos und Poster der Arbeit 01 (aiba)
├── index.html · impressum.html · datenschutz.html        Deutsch
├── referenzen/
│   ├── index.html    Arbeit 01 öffentlich, Arbeiten 02–06 hinter dem Zugang
│   ├── inhalt.enc    verschlüsselter Inhalt (nur Chiffretext)
│   └── medien/       verschlüsselte Videos und große Bilder (media-*.bin)
├── en/                                                   Englisch (index, imprint, privacy, references/)
├── zugang.json      Zugangscodes / Einladungslinks (nur verschlüsselt)
├── CNAME · robots.txt · .nojekyll
```

## Arbeiten

01 Banking (aiba, öffentlich) · 02 Design System · 03 Basisalarm · 04 Alarmierung · 05 Logistik · 06 Mini Figure Out

- `referenzen/` (EN `en/references/`) zeigt ohne Code Arbeit 01 aus `<template id="arbeit-oeffentlich">`.
- `#arbeit-02` … `#arbeit-06` (EN `#work-02` …) zeigen ohne Code die Zugangsmaske, mit Code den verschlüsselten Inhalt.
- Erzeugt wird alles im privaten Ordner `quelle-privat` mit `python3 arbeiten_bauen.py <repo> <hauptcode>` (Texte in `arbeiten_texte.py`). Hauptcode und Klartexte liegen nie im Repo.
- Bilder der Arbeiten sind in den verschlüsselten Inhalt eingebettet; Videos und große Bilder liegen als `referenzen/medien/media-*.bin`
  (05 Karte Logistik · 07 Live Activity · 08–11 Design System · 12–18 Mini Figure Out).

## Zugangsschutz

Der Inhalt liegt nur verschlüsselt vor (AES-256-GCM, Schlüssel per PBKDF2-SHA256 aus dem Code). Die Seite lädt die Datei, entschlüsselt sie im Browser und zeigt die Arbeit.

- **Einladungslink:** `https://www.newneed.de/referenzen/#show-me-more` (englisch `…/en/references/#show-me-more`) öffnet ohne Eingabe; der Browser merkt sich den Code für beide Sprachen.
- **Mehrere Codes:** `zugang.json` enthält je Zugangscode einen Eintrag mit dem verschlüsselten Hauptcode (erzeugt mit `quelle-privat/zugang-erstellen.mjs`). Eintrag löschen = Code gesperrt.
- Videos werden erst nahe am sichtbaren Bereich geladen, im Browser entschlüsselt und spielen nur, solange sie sichtbar sind. Bei „Bewegung reduzieren“ bleibt das Poster stehen.
- Braucht https (GitHub Pages) und funktioniert nicht über `file://`; lokal testen mit `python3 -m http.server`.

## Hell/Dunkel und Sprache

- Oben links Sprache (Globus + DE/EN, Link auf die Gegenseite, Anker werden mitübersetzt – `js/site.js`).
- Oben rechts Hell/Dunkel (Sonne/Mond). Ohne Wahl gilt die Systemeinstellung; die Wahl wird im Browser gemerkt (`mode`).
- `<html data-view="editorial">` steht fest in jeder Seite, `data-theme="light|dark"` setzt der Schalter.

## Bewegung

Jeweils einmal beim Sichtbarwerden, bei „Bewegung reduzieren“ aus: Kennzahlen zählen hoch, Serif-Überschriften färben sich wortweise ein, Abbildungen blenden gestaffelt ein. Arbeit 02 hat eine Scroll-Bühne (Screenshot läuft im Laptop von selbst nach unten).

## Farben

| Token | Wert | Einsatz |
|---|---|---|
| `--e-azure-700` | `#316cff` | große Serif-Akzente, Linien, Fokusring (nur große Schrift, 3,95 : 1) |
| `--e-azure-800` | `#2a5cd9` | Akzent in kleiner Schrift, Flächen mit weißer Schrift (WCAG AA) |

## Veröffentlichen und Cache

Änderungen mit GitHub Desktop committen und pushen (Pages: Branch `main`, Ordner `/`). CSS- und JS-Links tragen einen Versionsparameter (`?v=…`) – bei jeder Änderung an `css/` oder `js/` in allen HTML-Dateien erhöhen.
