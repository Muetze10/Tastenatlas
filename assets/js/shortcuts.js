/* Tastenatlas – Inhalte. Alle Kürzel sind für die jeweils aktuellen Standard-Belegungen gedacht. */
(function () {
  "use strict";

  const categories = [
    { id: "basics",    name: "Grundlagen",    color: "#FFD35A", icon: "bolt",    tagline: "Die Basics, die sitzen müssen." },
    { id: "text",      name: "Text & Cursor", color: "#BFE6CE", icon: "text",    tagline: "Schneller durch Wörter und Zeilen." },
    { id: "browser",   name: "Browser",       color: "#B9D8FF", icon: "globe",   tagline: "Weniger Klicken im Netz." },
    { id: "shots",     name: "Screenshots",   color: "#FFC4B5", icon: "camera",  tagline: "Festhalten, was du siehst." },
    { id: "windows",   name: "Fenster",       color: "#D6C8FF", icon: "layout",  tagline: "Ordnung auf dem Schirm." },
    { id: "files",     name: "Dateien",       color: "#FFDDB0", icon: "folder",  tagline: "Finder & Explorer im Griff." },
    { id: "system",    name: "System",        color: "#D9ED9F", icon: "sliders", tagline: "Alles, was das System kann." }
  ];

  /* keys = Schritte (Abfolge), jeder Schritt ist eine Kombination aus Tasten.
     Die letzte Taste eines Schritts wird farbig hervorgehoben. */
  const shortcuts = [
    /* ── Grundlagen ───────────────────────────────────────────── */
    {
      id: "copy", cat: "basics", title: "Kopieren",
      desc: "Markierten Text oder eine Datei in die Zwischenablage legen.",
      keys: { mac: [["⌘", "C"]], win: [["Strg", "C"]] },
      keywords: ["copy", "clipboard", "zwischenablage", "cmd c", "strg c"]
    },
    {
      id: "cut", cat: "basics", title: "Ausschneiden",
      desc: "Markiertes entfernen und in die Zwischenablage legen.",
      keys: { mac: [["⌘", "X"]], win: [["Strg", "X"]] },
      keywords: ["cut", "clipboard", "zwischenablage"]
    },
    {
      id: "paste", cat: "basics", title: "Einfügen",
      desc: "Den Inhalt der Zwischenablage an der Cursorposition einfügen.",
      keys: { mac: [["⌘", "V"]], win: [["Strg", "V"]] },
      keywords: ["paste", "clipboard", "zwischenablage"]
    },
    {
      id: "undo", cat: "basics", title: "Rückgängig",
      desc: "Die letzte Aktion Schritt für Schritt zurücknehmen.",
      keys: { mac: [["⌘", "Z"]], win: [["Strg", "Z"]] },
      keywords: ["undo", "zurück", "widerrufen", "fehler"]
    },
    {
      id: "redo", cat: "basics", title: "Wiederholen",
      desc: "Eine rückgängig gemachte Aktion wiederherstellen.",
      keys: { mac: [["⇧", "⌘", "Z"]], win: [["Strg", "Y"]] },
      keywords: ["redo", "vorwärts", "wiederherstellen", "wiederholen"]
    },
    {
      id: "selectAll", cat: "basics", title: "Alles auswählen",
      desc: "Gesamten Text, alle Dateien im Ordner oder alle Inhalte markieren.",
      keys: { mac: [["⌘", "A"]], win: [["Strg", "A"]] },
      keywords: ["select all", "markieren", "alles"]
    },
    {
      id: "save", cat: "basics", title: "Speichern",
      desc: "Das aktuelle Dokument sichern.",
      keys: { mac: [["⌘", "S"]], win: [["Strg", "S"]] },
      keywords: ["save", "sichern", "datei"]
    },
    {
      id: "find", cat: "basics", title: "Suchen",
      desc: "Im Dokument, in der App oder auf der Webseite nach einem Begriff suchen.",
      keys: { mac: [["⌘", "F"]], win: [["Strg", "F"]] },
      keywords: ["find", "suchen", "ersetzen", "text"]
    },

    /* ── Text & Cursor ────────────────────────────────────────── */
    {
      id: "jumpWord", cat: "text", title: "Wortweise springen",
      desc: "Den Cursor mit ← oder → in Sprüngen von einem Wort zum nächsten bewegen.",
      keys: { mac: [["⌥", "←/→"]], win: [["Strg", "←/→"]] },
      keywords: ["wort", "springen", "cursor", "pfeil", "navigation", "word"]
    },
    {
      id: "lineStartEnd", cat: "text", title: "Zeilenanfang & -ende",
      desc: "Mit ← an den Zeilenanfang, mit → ans Ende der aktuellen Zeile springen.",
      keys: { mac: [["⌘", "←/→"]], win: [["Pos1 / Ende"]] },
      keywords: ["zeile", "anfang", "ende", "home", "end", "pos1", "cursor"]
    },
    {
      id: "docStartEnd", cat: "text", title: "Dokumentanfang & -ende",
      desc: "Mit ↑ an den Anfang, mit ↓ ans Ende des gesamten Dokuments springen.",
      keys: { mac: [["⌘", "↑/↓"]], win: [["Strg", "Pos1 / Ende"]] },
      keywords: ["dokument", "anfang", "ende", "home", "end", "cursor", "seite"]
    },
    {
      id: "deleteWord", cat: "text", title: "Wortweise löschen",
      desc: "Das Wort links vom Cursor auf einmal löschen.",
      keys: { mac: [["⌥", "⌫"]], win: [["Strg", "Backspace"]] },
      keywords: ["wort", "löschen", "loeschen", "backspace", "entf", "text"]
    },
    {
      id: "moveLine", cat: "text", title: "Zeile verschieben",
      desc: "Die aktuelle Zeile in Code-Editoren wie VS Code nach oben oder unten verschieben.",
      keys: { mac: [["⌥", "↑/↓"]], win: [["Alt", "↑/↓"]] },
      keywords: ["zeile", "verschieben", "editor", "vs code", "programmieren", "code"]
    },

    /* ── Browser ──────────────────────────────────────────────── */
    {
      id: "newTab", cat: "browser", title: "Neuer Tab",
      desc: "Einen frischen Tab im Browser öffnen.",
      keys: { mac: [["⌘", "T"]], win: [["Strg", "T"]] },
      keywords: ["tab", "neuer tab", "browser", "fenster"]
    },
    {
      id: "closeTab", cat: "browser", title: "Tab schließen",
      desc: "Den aktuellen Browser-Tab schließen.",
      keys: { mac: [["⌘", "W"]], win: [["Strg", "W"]] },
      keywords: ["tab", "schließen", "schliessen", "close", "browser"]
    },
    {
      id: "reopenTab", cat: "browser", title: "Tab wieder öffnen",
      desc: "Einen versehentlich geschlossenen Tab zurückholen – auch mehrfach hintereinander.",
      keys: { mac: [["⇧", "⌘", "T"]], win: [["Strg", "Shift", "T"]] },
      keywords: ["tab", "wieder", "öffnen", "oeffnen", "reopen", "zurück", "versehentlich"]
    },
    {
      id: "focusAddress", cat: "browser", title: "Adressleiste fokussieren",
      desc: "Direkt in die Adresszeile springen und lossuchen oder eine URL tippen.",
      keys: { mac: [["⌘", "L"]], win: [["Strg", "L"]] },
      keywords: ["adresse", "url", "adressleiste", "leiste", "browser", "eingabe"]
    },
    {
      id: "reload", cat: "browser", title: "Seite neu laden",
      desc: "Die aktuelle Webseite aktualisieren. Auf Windows klappt auch F5.",
      keys: { mac: [["⌘", "R"]], win: [["Strg", "R"]] },
      keywords: ["reload", "aktualisieren", "neu laden", "refresh", "f5"]
    },
    {
      id: "privateWindow", cat: "browser", title: "Privates Fenster",
      desc: "Inkognito- oder Privatfenster öffnen (Firefox: ⇧⌘P bzw. Strg+Shift+P).",
      keys: { mac: [["⇧", "⌘", "N"]], win: [["Strg", "Shift", "N"]] },
      keywords: ["inkognito", "privat", "private", "incognito", "fenster", "browser"]
    },
    {
      id: "bookmark", cat: "browser", title: "Lesezeichen setzen",
      desc: "Die aktuelle Seite als Lesezeichen speichern.",
      keys: { mac: [["⌘", "D"]], win: [["Strg", "D"]] },
      keywords: ["lesezeichen", "bookmark", "favorit", "merken", "seite"]
    },
    {
      id: "resetZoom", cat: "browser", title: "Zoom zurücksetzen",
      desc: "Die Webseite zurück auf 100 % zoomen.",
      keys: { mac: [["⌘", "0"]], win: [["Strg", "0"]] },
      keywords: ["zoom", "größe", "groesse", "100", "ansicht", "browser"]
    },

    /* ── Screenshots ──────────────────────────────────────────── */
    {
      id: "screenshotSelect", cat: "shots", title: "Screenshot: Auswahl",
      desc: "Mit der Maus einen Bildausschnitt auswählen und aufnehmen.",
      keys: { mac: [["⇧", "⌘", "4"]], win: [["Win", "Shift", "S"]] },
      keywords: ["screenshot", "auswahl", "ausschnitt", "bildschirm", "foto", "snip", "aufnehmen"]
    },
    {
      id: "screenshotFull", cat: "shots", title: "Screenshot: Ganzer Bildschirm",
      desc: "Den kompletten Bildschirm aufnehmen. Windows speichert unter „Bilder › Screenshots“.",
      keys: { mac: [["⇧", "⌘", "3"]], win: [["Win", "Druck"]] },
      keywords: ["screenshot", "bildschirm", "komplett", "ganz", "foto", "druck", "print"]
    },
    {
      id: "screenshotWindow", cat: "shots", title: "Screenshot: Aktives Fenster",
      desc: "Gezielt nur das Fenster im Vordergrund aufnehmen – auf dem Mac nach ⇧⌘4 erst die Leertaste drücken.",
      keys: { mac: [["⇧", "⌘", "4"], ["Leertaste"]], win: [["Alt", "Druck"]] },
      keywords: ["screenshot", "fenster", "aktiv", "vordergrund", "foto", "aufnehmen"]
    },
    {
      id: "screenRecord", cat: "shots", title: "Bildschirm aufnehmen",
      desc: "Ein Video vom Bildschirm aufnehmen. Auf dem Mac öffnet sich die Werkzeugleiste, unter Windows startet die Xbox Game Bar.",
      keys: { mac: [["⇧", "⌘", "5"]], win: [["Win", "Alt", "R"]] },
      keywords: ["video", "aufnehmen", "aufnahme", "record", "screen", "bildschirm", "game bar"]
    },

    /* ── Fenster ──────────────────────────────────────────────── */
    {
      id: "switchApp", cat: "windows", title: "App wechseln",
      desc: "Schnell zwischen offenen Apps wechseln: Taste halten und mit Tab weiterzappen.",
      keys: { mac: [["⌘", "Tab"]], win: [["Alt", "Tab"]] },
      keywords: ["app", "wechseln", "switcher", "task", "alt tab", "cmd tab", "fenster"]
    },
    {
      id: "windowOverview", cat: "windows", title: "Fenster-Übersicht",
      desc: "Alle offenen Fenster auf einen Blick sehen – Mission Control bzw. Task View.",
      keys: { mac: [["⌃", "↑"]], win: [["Win", "Tab"]] },
      keywords: ["mission control", "task view", "übersicht", "uebersicht", "fenster", "desktop", "virtual"]
    },
    {
      id: "closeWindow", cat: "windows", title: "Fenster schließen",
      desc: "Das aktive Fenster schließen.",
      keys: { mac: [["⌘", "W"]], win: [["Alt", "F4"]] },
      keywords: ["fenster", "schließen", "schliessen", "close", "alt f4"]
    },
    {
      id: "quitApp", cat: "windows", title: "App beenden",
      desc: {
        mac: "Die aktive App samt ihren Fenstern komplett beenden.",
        win: "Schließt das aktive Fenster – ist es das letzte, wird die App beendet."
      },
      keys: { mac: [["⌘", "Q"]], win: [["Alt", "F4"]] },
      keywords: ["app", "beenden", "quittieren", "quit", "schließen", "alt f4"]
    },
    {
      id: "fullscreen", cat: "windows", title: "Vollbild ein/aus",
      desc: {
        mac: "Den aktiven Bereich im Vollbildmodus anzeigen – und mit demselben Kürzel wieder verlassen.",
        win: "In Browsern und vielen Apps zwischen Vollbild und Fenster wechseln."
      },
      keys: { mac: [["⌃", "⌘", "F"]], win: [["F11"]] },
      keywords: ["vollbild", "fullscreen", "f11", "bildschirm", "fenster"]
    },
    {
      id: "minimizeWindow", cat: "windows", title: "Fenster minimieren",
      desc: {
        mac: "Das aktive Fenster in den Dock legen.",
        win: "Das aktive Fenster minimieren – bei einem maximierten Fenster ggf. zweimal drücken."
      },
      keys: { mac: [["⌘", "M"]], win: [["Win", "↓"]] },
      keywords: ["minimieren", "dock", "fenster", "verkleinern", "minimize"]
    },
    {
      id: "minimizeAll", cat: "windows", title: "Alle Fenster minimieren",
      desc: {
        mac: "Alle Fenster der aktiven App auf einmal minimieren.",
        win: "Alle offenen Fenster minimieren und den Desktop freilegen."
      },
      keys: { mac: [["⌥", "⌘", "M"]], win: [["Win", "M"]] },
      keywords: ["alle", "minimieren", "desktop", "fenster", "aufräumen", "aufraeumen"]
    },

    /* ── Dateien ──────────────────────────────────────────────── */
    {
      id: "newFileWindow", cat: "files", title: "Neues Dateifenster",
      desc: "Ein weiteres Finder- bzw. Explorer-Fenster öffnen.",
      keys: { mac: [["⌘", "N"]], win: [["Strg", "N"]] },
      keywords: ["finder", "explorer", "fenster", "datei", "neu", "öffnen", "oeffnen"]
    },
    {
      id: "newFolder", cat: "files", title: "Neuer Ordner",
      desc: "Im Finder bzw. Explorer einen neuen Ordner anlegen.",
      keys: { mac: [["⇧", "⌘", "N"]], win: [["Strg", "Shift", "N"]] },
      keywords: ["ordner", "folder", "neu", "anlegen", "erstellen", "datei"]
    },
    {
      id: "rename", cat: "files", title: "Umbenennen",
      desc: "Die ausgewählte Datei oder den Ordner umbenennen.",
      keys: { mac: [["Enter"]], win: [["F2"]] },
      keywords: ["umbenennen", "name", "rename", "return", "f2", "datei"]
    },
    {
      id: "trash", cat: "files", title: "In den Papierkorb",
      desc: "Ausgewählte Dateien in den Papierkorb verschieben.",
      keys: { mac: [["⌘", "⌫"]], win: [["Entf"]] },
      keywords: ["papierkorb", "löschen", "loeschen", "trash", "entf", "delete"]
    },
    {
      id: "deletePermanent", cat: "files", title: "Endgültig löschen",
      desc: "Dateien sofort und ohne Umweg über den Papierkorb löschen.",
      keys: { mac: [["⌥", "⌘", "⌫"]], win: [["Shift", "Entf"]] },
      keywords: ["löschen", "loeschen", "endgültig", "endgueltig", "papierkorb", "delete", "entf"]
    },
    {
      id: "getInfo", cat: "files", title: "Info & Eigenschaften",
      desc: "Größe, Typ, Ort und weitere Details zur ausgewählten Datei anzeigen.",
      keys: { mac: [["⌘", "I"]], win: [["Alt", "Enter"]] },
      keywords: ["info", "informationen", "eigenschaften", "details", "größe", "groesse", "datei"]
    },
    {
      id: "quickLook", cat: "files", title: "Schnellvorschau",
      desc: {
        mac: "Die ausgewählte Datei mit der Leertaste ansehen, ohne sie zu öffnen.",
        win: "Im Explorer das Vorschaufenster für die ausgewählte Datei ein- oder ausblenden."
      },
      keys: { mac: [["Leertaste"]], win: [["Alt", "P"]] },
      keywords: ["vorschau", "quick look", "leertaste", "space", "datei", "ansehen", "preview"]
    },

    /* ── System ───────────────────────────────────────────────── */
    {
      id: "osSearch", cat: "system", title: "Spotlight / Windows-Suche",
      desc: {
        mac: "Spotlight öffnen: Apps, Dateien, Rechner und mehr finden.",
        win: "Die Windows-Suche öffnen: Apps, Dateien und Einstellungen finden."
      },
      keys: { mac: [["⌘", "Leertaste"]], win: [["Win", "S"]] },
      keywords: ["spotlight", "suche", "search", "windows suche", "apps", "finden", "start"]
    },
    {
      id: "emoji", cat: "system", title: "Emoji & Sonderzeichen",
      desc: "Die Zeichenauswahl öffnen und Emojis, Symbole oder Sonderzeichen einfügen.",
      keys: { mac: [["⌃", "⌘", "Leertaste"]], win: [["Win", "."]] },
      keywords: ["emoji", "emojis", "sonderzeichen", "symbole", "zeichen", "smiley", "tastatur"]
    },
    {
      id: "taskManager", cat: "system", title: "Task-Manager öffnen",
      desc: {
        mac: "Das Fenster „Sofort beenden“ öffnen, um eine hängende App zu schließen.",
        win: "Den Task-Manager direkt öffnen, um Prozesse zu prüfen oder Apps zu beenden."
      },
      keys: { mac: [["⌥", "⌘", "Esc"]], win: [["Strg", "Shift", "Esc"]] },
      keywords: ["task manager", "taskmanager", "force quit", "sofort beenden", "hängende app", "prozess"]
    },
    {
      id: "lock", cat: "system", title: "Bildschirm sperren",
      desc: "Den Rechner sofort sperren, wenn du kurz weggehst.",
      keys: { mac: [["⌃", "⌘", "Q"]], win: [["Win", "L"]] },
      keywords: ["sperren", "lock", "bildschirm", "abmelden", "sicherheit", "weggehen"]
    },
    {
      id: "switchKeyboard", cat: "system", title: "Tastatursprache wechseln",
      desc: {
        mac: "Zwischen Eingabequellen wechseln, z. B. Deutsch und Englisch (in den Einstellungen anpassbar).",
        win: "Zwischen installierten Tastaturlayouts wechseln, z. B. Deutsch und Englisch."
      },
      keys: { mac: [["⌃", "Leertaste"]], win: [["Win", "Leertaste"]] },
      keywords: ["sprache", "tastatur", "layout", "eingabequelle", "englisch", "deutsch", "wechseln"]
    }
  ];

  /* Reihenfolge im Hero-Karussell */
  const featured = ["copy", "reopenTab", "screenshotSelect", "switchApp", "osSearch", "undo"];

  /* Laufband unter dem Hero */
  const ticker = ["copy", "reopenTab", "screenshotSelect", "switchApp", "emoji", "newFolder", "osSearch", "undo"];

  /* Übersetzungstabelle: Mac ↔ Windows */
  const compare = ["copy", "jumpWord", "lineStartEnd", "docStartEnd", "windowOverview", "osSearch"];

  /* Fragen für die Trockenübung (bewusst nur eindeutige Einzelkombinationen) */
  const quiz = [
    { id: "undo",      prompt: "Ein Klick zu viel – du willst die letzte Aktion rückgängig machen." },
    { id: "copy",      prompt: "Du willst markierten Text in die Zwischenablage kopieren." },
    { id: "newTab",    prompt: "Du möchtest im Browser einen neuen Tab öffnen." },
    { id: "reopenTab", prompt: "Ein Tab war versehentlich zu – öffne ihn wieder." },
    { id: "screenshotSelect", prompt: "Du brauchst nur einen Ausschnitt deines Bildschirms." },
    { id: "switchApp", prompt: "Du willst schnell zur zuletzt benutzten App wechseln." },
    { id: "osSearch",  prompt: "Du suchst eine App oder Datei – öffne die Systemsuche." },
    { id: "lock",      prompt: "Du gehst kurz weg und willst den Bildschirm sperren." },
    { id: "newFolder", prompt: "Du brauchst im Dateimanager einen neuen Ordner." },
    { id: "emoji",     prompt: "Du willst in ein Textfeld ein Emoji einfügen – öffne die Zeichenauswahl." }
  ];

  window.TASTENATLAS = { categories, shortcuts, featured, ticker, compare, quiz };
})();
