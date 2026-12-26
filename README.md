# Tastenatlas – Mac × Windows × Linux Mint

Ein kleiner, komplett lokaler Spickzettel für die nützlichsten Tastenkürzel auf macOS, Windows und Linux Mint (Cinnamon). Kein Build, kein Server, kein Internet: einfach `index.html` im Browser öffnen.

## Loslegen

- **Direkt öffnen:** Doppelklick auf `index.html`.
- **macOS:** `Start.command` doppelklicken (öffnet die Seite im Standardbrowser).
- **Windows:** `Start.bat` doppelklicken (öffnet die Seite im Standardbrowser).
- **Linux:** `index.html` direkt öffnen, z. B. per Doppelklick oder `xdg-open index.html`.

Alles läuft offline. Schriften, Styles und Logik liegen im Ordner `assets/`, es werden keine externen Ressourcen geladen.

## Was drin ist

- **44 Tastenkürzel in 7 Bereichen** – Grundlagen, Text & Cursor, Browser, Screenshots, Fenster, Dateien, System – jeweils mit eigener Belegung für macOS, Windows und Linux Mint.
- **System-Umschalter** mit passendem Farbschema (Koralle für Mac, Blau für Windows, Grün für Linux Mint). Auch das Logo oben links wechselt mit dem System (⌘, Windows-Logo, Mint-Blatt), und die Windows-Taste erscheint als Windows-Symbol statt als Text „Win“. Die Auswahl wird im Browser gemerkt; beim ersten Besuch wird das System erkannt (Linux → Linux Mint).
- **Suche mit Schnelltreffern** im Hero und in der Werkzeugleiste. Sucht in Titeln, Beschreibungen, Bereichen, Stichwörtern und Tastennamen aller Systeme – inklusive Umlaut-Varianten wie `zurueck` für `zurück`. „Linux“, „Mint“ oder „Cinnamon“ finden die passenden Kürzel.
- **Bereichsfilter** als Chips und **Merkzettel**: Karten per Stern speichern, oben oder in der Leiste „Nur Gemerkte“ anzeigen. Der Merkzettel bleibt lokal im Browser (`localStorage`).
- **Vergleichstabelle:** sechs wichtige Griffe, direkt untereinander für Mac, Windows und Linux Mint, mit Merkregel.
- **Trockenübung:** sechs zufällige Fragen pro Runde, vier Antwortmöglichkeiten, direktes Feedback und Auswertung. Die Runde wird beim Systemwechsel neu gestartet.
- **Druckansicht:** über „Drucken“ oder die Fußzeile – eine aufgeräumte zweispaltige Liste nur mit den Shortcuts (die aktuell gewählte Systemseite).
- **Responsive** von 320 px bis zum großen Desktop, mit sichtbaren Fokusringen, `prefers-reduced-motion` und Screenreader-Ansagen.

## Tasten für diese Seite

| Taste | Wirkung |
| --- | --- |
| `/` | Suche fokussieren (Hero- oder Listen-Suche, je nach Scrollposition) |
| `1` | Mac anzeigen |
| `2` | Windows anzeigen |
| `3` | Linux Mint anzeigen |
| `Esc` | Suche leeren / Schnelltreffer schließen |

Die Tasten `1`, `2` und `3` sind nur aktiv, wenn du nicht gerade in einem Eingabefeld tippst.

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
  desc: "Einen frischen Tab im Browser öffnen.", // oder { mac: "…", win: "…", mint: "…" }
  keys: {
    mac: [["⌘", "T"]],       // Schritte (Abfolge) → Kombinationen aus Tasten
    win: [["Strg", "T"]],
    mint: [["Strg", "T"]]
  },
  keywords: ["tab", "browser", "öffnen"]
}
```

- Äußere Array-Ebene = Reihenfolge der Schritte (wird als „dann“ dargestellt).
- Innere Array-Ebene = gleichzeitig gedrückte Tasten. Die letzte Taste eines Schritts wird farbig hervorgehoben.
- Zweischritt-Beispiel: `[["⇧", "⌘", "4"], ["Leertaste"]]` ergibt `⇧ ⌘ 4 dann Leertaste`.
- `keys.mint: null` bedeutet: Für Linux Mint (Cinnamon) ist kein Standard-Kürzel belegt. Die Karte zeigt dann „Kein Standard-Kürzel“, und die Beschreibung nennt den praktischen Weg. Die Trockenübung lässt solche Einträge automatisch aus.

## Genauigkeit

Die Kürzel orientieren sich an den Standardbelegungen aktueller macOS-, Windows- und Linux-Mint-Versionen (Cinnamon) sowie gängiger Browser (Chrome, Edge, Firefox, Safari) und Dateimanager. Einige Kürzel sind app- oder herstellerabhängig; wo das wichtig ist, steht ein Hinweis in der Beschreibung.

- **Windows:** `Strg`, `Shift`, `Alt`, `Win` (wird als Windows-Logo dargestellt), `Entf`, `Druck`, `Pos1`, `Ende`, `Backspace`.
- **Linux Mint (Cinnamon):** `Strg` = Ctrl, `Umschalt` = Shift, `Super` = Windows-/Meta-Taste, `Alt`, `Eingabe` = Enter, `Entf` = Delete, `Druck` = Print, `Pos1`, `Ende`, `Backspace`. Beispiele: Screenshots über `Umschalt+Druck` (Auswahl), `Druck` (ganzer Bildschirm) und `Alt+Druck` (aktives Fenster); Bildschirmaufnahme `Strg+Alt+Umschalt+R`; Systemsuche `Super`; Fenster-Übersicht `Strg+Alt+↓`; Nemo: neuer Ordner `Strg+Umschalt+N`, Umbenennen `F2`, Info `Alt+Eingabe`.
- **Bewusste Sonderfälle unter Linux Mint:** Für „Fenster minimieren“ und „Task-Manager öffnen“ ist in Cinnamon standardmäßig keine Taste belegt (die Karten erklären den Weg über Fenstermenü bzw. Systemüberwachung). Emojis werden über die Unicode-Eingabe von GTK/IBus eingefügt (`Strg+Umschalt+U`, Hex-Code, `Eingabe`) – das klappt nicht in jeder App. Das private Fenster öffnet in Firefox mit `Strg+Umschalt+P`, in Chrome/Chromium mit `Strg+Umschalt+N`; die Karte zeigt die Firefox-Variante als Standard unter Mint und nennt die Alternative. `Strg+Q` zum Beenden ist in Firefox, VS Code, LibreOffice und Nemo belegt, nicht in jeder App.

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
