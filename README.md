# Tastenatlas – Mac × Windows × Linux Mint × KDE Plasma

Ein kleiner, komplett lokaler Spickzettel für die nützlichsten Tastenkürzel auf macOS, Windows, Linux Mint (Cinnamon) und KDE Plasma. Für die Linux-Systeme wird eine Windows-Tastatur angenommen. Kein Build, kein Server, kein Internet: einfach `index.html` im Browser öffnen.

## Loslegen

- **Direkt öffnen:** Doppelklick auf `index.html`.
- **macOS:** `Start.command` doppelklicken (öffnet die Seite im Standardbrowser).
- **Windows:** `Start.bat` doppelklicken (öffnet die Seite im Standardbrowser).
- **Linux:** `index.html` direkt öffnen, z. B. per Doppelklick oder `xdg-open index.html`.

Alles läuft offline. Schriften, Styles und Logik liegen im Ordner `assets/`, es werden keine externen Ressourcen geladen.

## Was drin ist

- **44 Tastenkürzel in 7 Bereichen** – Grundlagen, Text & Cursor, Browser, Screenshots, Fenster, Dateien, System – jeweils mit eigener Belegung für macOS, Windows, Linux Mint und KDE Plasma.
- **System-Umschalter** mit passendem Farbschema (Koralle für Mac, Blau für Windows, Grün für Linux Mint, KDE-Blau für KDE Plasma). Auch das Logo oben links wechselt mit dem System (⌘, Windows-Logo, Mint-Blatt, KDE-Zahnrad), und die Windows-Taste erscheint als Windows-Symbol statt als Text „Win“. Die Auswahl wird im Browser gemerkt; beim ersten Besuch wird das System erkannt (Linux → Linux Mint, da Browser nicht verraten, ob Mint oder Plasma läuft).
- **Suche mit Schnelltreffern** im Hero und in der Werkzeugleiste. Sucht in Titeln, Beschreibungen, Bereichen, Stichwörtern und Tastennamen aller Systeme – inklusive Umlaut-Varianten wie `zurueck` für `zurück`. „Linux“, „Mint“, „Cinnamon“, „KDE“, „Plasma“, „Dolphin“ oder „Spectacle“ finden die passenden Kürzel; auch die Linux-Namen `Super`, `Meta`, `Umschalt` und `Eingabe` treffen die passenden Karten.
- **Bereichsfilter** als Chips und **Merkzettel**: Karten per Stern speichern, oben oder in der Leiste „Nur Gemerkte“ anzeigen. Der Merkzettel bleibt lokal im Browser (`localStorage`).
- **Vergleichstabelle:** sechs wichtige Griffe, direkt untereinander für Mac, Windows, Linux Mint und KDE Plasma, mit Merkregel.
- **Druckansicht:** über „Drucken“ oder die Fußzeile – eine aufgeräumte zweispaltige Liste nur mit den Shortcuts (die aktuell gewählte Systemseite).
- **Responsive** von 320 px bis zum großen Desktop, mit sichtbaren Fokusringen, `prefers-reduced-motion` und Screenreader-Ansagen.

## Tasten für diese Seite

| Taste | Wirkung |
| --- | --- |
| `/` | Suche fokussieren (Hero- oder Listen-Suche, je nach Scrollposition) |
| `1` | Mac anzeigen |
| `2` | Windows anzeigen |
| `3` | Linux Mint anzeigen |
| `4` | KDE Plasma anzeigen |
| `Esc` | Suche leeren / Schnelltreffer schließen |

Die Tasten `1` bis `4` sind nur aktiv, wenn du nicht gerade in einem Eingabefeld tippst.

## Aufbau

```
index.html                 Seitengerüst, alle statischen Texte und Sektionen
assets/
  css/styles.css           Styling, Tokens, Responsive, Druck, reduzierte Bewegung
  js/shortcuts.js          Inhalte: Bereiche, 44 Shortcuts, Hero-Auswahl, Vergleich
  js/app.js                Rendering, Suche, Filter, Merkzettel, Karussell, Tastatur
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
  desc: "Einen frischen Tab im Browser öffnen.", // oder { mac: "…", win: "…", mint: "…", kde: "…" }
  keys: {
    mac: [["⌘", "T"]],       // Schritte (Abfolge) → Kombinationen aus Tasten
    win: [["Strg", "T"]],
    mint: [["Strg", "T"]],
    kde: [["Strg", "T"]]
  },
  keywords: ["tab", "browser", "öffnen"]
}
```

- Äußere Array-Ebene = Reihenfolge der Schritte (wird als „dann“ dargestellt).
- Innere Array-Ebene = gleichzeitig gedrückte Tasten. Die letzte Taste eines Schritts wird farbig hervorgehoben.
- Zweischritt-Beispiel: `[["⇧", "⌘", "4"], ["Leertaste"]]` ergibt `⇧ ⌘ 4 dann Leertaste`.
- `keys.mint: null` oder `keys.kde: null` bedeutet: Für dieses System ist kein Standard-Kürzel belegt. Die Karte zeigt dann „Kein Standard-Kürzel“, und die Beschreibung nennt den praktischen Weg.

## Genauigkeit

Die Kürzel orientieren sich an den Standardbelegungen aktueller macOS-, Windows-, Linux-Mint- (Cinnamon) und KDE-Plasma-Versionen (Plasma 6) sowie gängiger Browser (Chrome, Edge, Firefox, Safari) und Dateimanager. Einige Kürzel sind app- oder herstellerabhängig; wo das wichtig ist, steht ein Hinweis in der Beschreibung.

- **Windows:** `Strg`, `Shift`, `Alt`, die Windows-Taste (erscheint als Windows-Logo), `Entf`, `Druck`, `Pos1`, `Ende`, `Backspace`.
- **Linux auf Windows-Tastaturen:** Für Linux Mint und KDE Plasma wird eine Windows-Tastatur angenommen. Die Tasten heißen deshalb wie unter Windows: `Strg`, `Shift` (Linux: Umschalt), `Enter` (Linux: Eingabe), `Alt`, `Entf`, `Druck`, `Pos1`, `Ende`, `Bild ↑`/`Bild ↓` (Page Up/Page Down), `Backspace`; die Windows-Taste (Linux: Super bzw. Meta) erscheint als Windows-Logo.
- **Linux Mint (Cinnamon):** Beispiele: Screenshots über `Shift+Druck` (Auswahl), `Druck` (ganzer Bildschirm) und `Alt+Druck` (aktives Fenster); Bildschirmaufnahme `Strg+Alt+Shift+R`; Systemsuche Windows-Taste (Linux: Super); Fenster-Übersicht `Strg+Alt+↓`; Nemo: neuer Ordner `Strg+Shift+N`, Umbenennen `F2`, Info `Alt+Enter`.
- **Bewusste Sonderfälle unter Linux Mint:** Für „Fenster minimieren“ und „Task-Manager öffnen“ ist in Cinnamon standardmäßig keine Taste belegt (die Karten erklären den Weg über Fenstermenü bzw. Systemüberwachung). Emojis werden über die Unicode-Eingabe von GTK/IBus eingefügt (`Strg+Shift+U`, Hex-Code, `Enter`) – das klappt nicht in jeder App. Das private Fenster öffnet in Firefox mit `Strg+Shift+P`, in Chrome/Chromium mit `Strg+Shift+N`; die Karte zeigt die Firefox-Variante als Standard unter Mint und nennt die Alternative. `Strg+Q` zum Beenden ist in Firefox, VS Code, LibreOffice und Nemo belegt, nicht in jeder App.
- **KDE Plasma 6:** Die Belegungen folgen den Standard-Kürzeln von KWin, Spectacle, Dolphin, KRunner und den KDE-Standardaktionen (`KStandardShortcut`) – dargestellt mit Windows-Tastaturbezeichnungen (Windows-Taste = Meta):
  - **KWin:** Fenster wechseln `Alt+Tab` (auch Windows-Taste+Tab), Übersicht Windows-Taste+W, schließen `Alt+F4`, minimieren Windows-Taste+Bild ↓, Desktop freilegen Windows-Taste+D („Blick auf die Arbeitsfläche“), sperren Windows-Taste+L, Tastatursprache wechseln Windows-Taste+Alt+K.
  - **Spectacle:** `Druck` startet die Bereichsauswahl (Standard-Aktion beim Start; alternativ Windows-Taste+Shift+S), `Shift+Druck` nimmt den ganzen Bildschirm auf, Windows-Taste+Druck das aktive Fenster, Windows-Taste+Alt+R startet und stoppt die Bildschirmaufnahme.
  - **Dolphin:** neues Fenster `Strg+N`, neuer Ordner `Strg+Shift+N`, Umbenennen `F2`, Papierkorb `Entf`, endgültig löschen `Shift+Entf`, Eigenschaften `Alt+Enter`. Eine Leertaste-Schnellvorschau wie im Finder gibt es in Dolphin nicht; `F12` blendet stattdessen Vorschaubilder in der Dateiliste ein und aus.
  - **KRunner & Emoji:** KRunner öffnet mit `Alt+Leertaste` (auch `Alt+F2`), die Emoji-Auswahl mit Windows-Taste+`.` (Punkt). Für den Task-Manager (Systemüberwachung) ist kein Standard-Kürzel belegt – die Karte nennt den Weg über KRunner. `Strg+Q` beendet KDE-Programme wie Dolphin und Kate, nicht jede App. Das private Fenster öffnet in Firefox mit `Strg+Shift+P`, in Chrome/Chromium mit `Strg+Shift+N`. „Zeile verschieben“ (`Alt+↑/↓`) bezieht sich wie bei den anderen Systemen auf Code-Editoren wie VS Code, nicht auf einen KDE-Standard.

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
