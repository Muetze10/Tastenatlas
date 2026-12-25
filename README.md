# Tastenatlas – Mac × Windows

Ein kleiner, komplett lokaler Spickzettel für die nützlichsten Tastenkürzel auf macOS und Windows. Kein Build, kein Server, kein Internet: einfach `index.html` im Browser öffnen.

## Loslegen

- **Direkt öffnen:** Doppelklick auf `index.html`.
- **macOS:** `Start.command` doppelklicken (öffnet die Seite im Standardbrowser).
- **Windows:** `Start.bat` doppelklicken (öffnet die Seite im Standardbrowser).

Alles läuft offline. Schriften, Styles und Logik liegen im Ordner `assets/`, es werden keine externen Ressourcen geladen.

## Was drin ist

- **44 Tastenkürzel in 7 Bereichen** – Grundlagen, Text & Cursor, Browser, Screenshots, Fenster, Dateien, System – jeweils mit separater Belegung für macOS und Windows.
- **System-Umschalter** mit passendem Farbschema (Koralle für Mac, Blau für Windows). Die Auswahl wird im Browser gemerkt; beim ersten Besuch wird das System erkannt.
- **Suche mit Schnelltreffern** im Hero und in der Werkzeugleiste. Sucht in Titeln, Beschreibungen, Bereichen, Stichwörtern und Tastennamen – inklusive Umlaut-Varianten wie `zurueck` für `zurück`.
- **Bereichsfilter** als Chips und **Merkzettel**: Karten per Stern speichern, oben oder in der Leiste „Nur Gemerkte“ anzeigen. Der Merkzettel bleibt lokal im Browser (`localStorage`).
- **Vergleichstabelle:** sechs wichtige Griffe direkt nebeneinander – Mac links, Windows rechts, mit Merkregel.
- **Trockenübung:** sechs zufällige Fragen pro Runde, vier Antwortmöglichkeiten, direktes Feedback und Auswertung. Die Runde wird beim Systemwechsel neu gestartet.
- **Druckansicht:** über „Drucken“ oder die Fußzeile – eine aufgeräumte zweispaltige Liste nur mit den Shortcuts (die aktuell gewählte Systemseite).
- **Responsive** von 320 px bis zum großen Desktop, mit sichtbaren Fokusringen, `prefers-reduced-motion` und Screenreader-Ansagen.

## Tasten für diese Seite

| Taste | Wirkung |
| --- | --- |
| `/` | Suche fokussieren (Hero- oder Listen-Suche, je nach Scrollposition) |
| `1` | Mac anzeigen |
| `2` | Windows anzeigen |
| `Esc` | Suche leeren / Schnelltreffer schließen |

Die Tasten `1` und `2` sind nur aktiv, wenn du nicht gerade in einem Eingabefeld tippst.

## Aufbau

```
index.html                 Seitengerüst, alle statischen Texte und Sektionen
assets/
  css/styles.css           Styling, Tokens, Responsive, Druck, reduzierte Bewegung
  js/shortcuts.js          Inhalte: Bereiche, 44 Shortcuts, Hero-Auswahl, Vergleich, Quizfragen
  js/app.js                Rendering, Suche, Filter, Merkzettel, Karussell, Quiz, Tastatur
  fonts/                   lokal eingebundene Webfonts inkl. Lizenz
  favicon.svg
README.md
Start.command              optionaler Doppelklick-Start für macOS
Start.bat                  optionaler Doppelklick-Start für Windows
```

Möchtest du ein Kürzel ergänzen oder korrigieren? Alle Inhalte stehen in `assets/js/shortcuts.js`. Ein Eintrag sieht so aus:

```js
{
  id: "newTab",              // eindeutig, wird auch für Merkzettel genutzt
  cat: "browser",            // ID aus categories
  title: "Neuer Tab",
  desc: "Einen frischen Tab im Browser öffnen.", // oder { mac: "…", win: "…" }
  keys: {
    mac: [["⌘", "T"]],       // Schritte (Abfolge) → Kombinationen aus Tasten
    win: [["Strg", "T"]]
  },
  keywords: ["tab", "browser", "öffnen"]
}
```

- Äußere Array-Ebene = Reihenfolge der Schritte (wird als „dann“ dargestellt).
- Innere Array-Ebene = gleichzeitig gedrückte Tasten. Die letzte Taste eines Schritts wird farbig hervorgehoben.
- Zweischritt-Beispiel: `[["⇧", "⌘", "4"], ["Leertaste"]]` ergibt `⇧ ⌘ 4 dann Leertaste`.

## Genauigkeit

Die Kürzel orientieren sich an den Standardbelegungen aktueller macOS- und Windows-Versionen sowie gängiger Browser (Chrome, Edge, Firefox, Safari). Einige Kürzel sind app- oder herstellerabhängig; wo das wichtig ist, steht ein Hinweis in der Beschreibung (z. B. Task-Manager, Privatfenster in Firefox, Vollbild mit F11, Xbox Game Bar). Windows-Tastennamen sind deutsch beschriftet: `Strg`, `Shift`, `Alt`, `Win`, `Entf`, `Druck`, `Pos1`, `Ende`, `Backspace`.

## Datenschutz & Technik

- Reines HTML, CSS und JavaScript – keine Abhängigkeiten, keine Build-Werkzeuge, keine Tracker, keine Cookies.
- Gespeichert werden nur zwei Dinge im `localStorage` des Browsers: die gewählte Systemseite und die IDs der gemerkten Shortcuts. Beides ist optional; ohne `localStorage` funktioniert die Seite weiterhin, merkt sich nur nichts.
- Getestet in Chromium (Desktop und Mobil). Die Seite nutzt unter anderem `overflow: clip`, `text-wrap`, `:focus-visible` und `backdrop-filter`; ältere Browser blenden einzelne Effekte einfach aus.

## Schriften

Lokal eingebunden als WOFF2 (Latin-Subset), alle unter der SIL Open Font License 1.1:

- **DM Sans** – Fließtext
- **Space Grotesk** – Überschriften und Tastenbeschriftungen
- **JetBrains Mono** – Nummern, Labels, Tastatur-Tags

Lizenztext und Copyright-Hinweise: `assets/fonts/OFL.txt`.
