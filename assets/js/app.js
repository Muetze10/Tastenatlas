/* Tastenatlas – Logik. Kein Framework, keine Abhängigkeiten. */
(function () {
  "use strict";

  const DATA = window.TASTENATLAS;
  if (!DATA) return;

  const { categories, shortcuts, featured, ticker, compare, quiz } = DATA;
  const shortcutById = new Map(shortcuts.map((s) => [s.id, s]));
  const categoryById = new Map(categories.map((c, i) => [c.id, Object.assign({ index: i }, c)]));
  const TOTAL = shortcuts.length;

  const STORE_OS = "tastenatlas.os.v1";
  const STORE_FAV = "tastenatlas.favorites.v1";

  const OS_DATIVE = { mac: "auf dem Mac", win: "unter Windows", mint: "unter Linux Mint", kde: "unter KDE Plasma" };
  const OS_LABEL = { mac: "macOS", win: "Windows", mint: "Linux Mint", kde: "KDE Plasma" };
  const KEY_TO_OS = { "1": "mac", "2": "win", "3": "mint", "4": "kde" };

  const STAR_PATH = "M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4L12 17.4l-5.7 3 1.1-6.4L2.8 9.5l6.4-.9L12 2.8Z";
  const MAX_QUIZ = 6;

  /* Windows-Logo (vier Scheiben) als Inline-Glyphe für Tastenkappen, Brand & Legende */
  const WIN_GLYPH_PATH = "M1 2.7 7.2 1.8v5.9H1V2.7Zm6.9-1L15 .5v7.2H7.9V1.7ZM1 8.4h6.2v5.9L1 13.3V8.4Zm6.9 0H15v7.1l-7.1-1V8.4Z";
  const WIN_KEY_HTML = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="' + WIN_GLYPH_PATH + '"/></svg>';
  const MINT_GLYPH_HTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>';
  /* KDE-Logo (K mit Zahnrad) als Inline-Glyphe für Marke & Umschalter */
  const KDE_GLYPH_PATH = "m18.8061 267.477-4.30242.41187v17.7156l4.25685-.64088v-7.55326l5.72205 8.37759 4.48586-1.41935-5.85934-8.05685 5.90521-7.59912-4.57729-1.05245-5.67649 7.59883zm-9.75254 4.31712c-.04858.005-.09551.0265-.13199.0632l-1.68863 1.68833c-.071.0712-.08437.18161-.03203.26782l1.97702 3.25614c-.35065.5895-.63169 1.22509-.83255 1.89559l-3.6295.75494c-.10098.0209-.17374.11039-.17374.21402v2.38772c0 .10098.06909.18844.16639.21196l3.52278.86107c.18786.77655.47897 1.51268.86372 2.18928l-2.03906 3.10944c-.05689.0869-.045.20138.0285.27458l1.68804 1.68834c.071.0708.18183.0847.26841.0326l3.19528-1.94057c.62765.36219 1.30454.64721 2.01995.8405l.74553 3.58451c.02098.10157.11076.17375.21373.17375h2.38802c.10039 0 .188-.0685.21196-.16699l.87812-3.59186c.73745-.19902 1.43492-.49565 2.07786-.8743l3.14883 2.06463c.08658.057.20109.0456.27458-.0279l1.68863-1.68834c.07143-.0714.08422-.18182.03174-.26781l-1.14947-1.89442-.37189.11759c-.05421.0171-.11333-.003-.14522-.0503 0 0-.73319-1.07332-1.68011-2.45915-1.13197 2.21544-3.43502 3.73297-6.09453 3.73297-3.77847 0-6.84183-3.06343-6.84183-6.84212 0-2.77974 1.65799-5.17032 4.03813-6.24122v-1.76506c-.43318.15154-.85196.33425-1.24972.55092-.00029-.00027-.00058-.001-.0017-.002l-3.22292-2.11384c-.04341-.0284-.09371-.0397-.14229-.0347z";
  const KDE_GLYPH_HTML = '<svg viewBox="2.475 2.98 28.6 28.6" aria-hidden="true" focusable="false"><g transform="translate(0 -263.13)"><path fill="currentColor" d="' + KDE_GLYPH_PATH + '"/></g></svg>';
  const BRAND_MARKS = { mac: "⌘", win: WIN_KEY_HTML, mint: MINT_GLYPH_HTML, kde: KDE_GLYPH_HTML };

  const ICONS = {
    bolt: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z"/>',
    text: '<path d="M8 4.5h8.5M12.4 4.5V19.5M8.5 19.5h7.8"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.5 4 5.5 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.5-4-9s1.4-6.5 4-9Z"/>',
    camera: '<path d="M4 8.5a2 2 0 0 1 2-2h2l1.4-2h5.2l1.4 2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z"/><circle cx="12" cy="12.5" r="3.2"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 10h18M9.5 10v10"/>',
    folder: '<path d="M3 7.5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9Z"/>',
    sliders: '<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.2"/><circle cx="8.5" cy="17" r="2.2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    star: '<path d="' + STAR_PATH + '"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>'
  };

  const SPEECH = {
    "⌘": "Befehl", "⌥": "Option", "⇧": "Umschalt", "⌃": "Control",
    "⌫": "Rücktaste", "↑": "Pfeil hoch", "↓": "Pfeil runter",
    "←": "Pfeil links", "→": "Pfeil rechts",
    "↑/↓": "Pfeil hoch oder runter", "←/→": "Pfeil links oder rechts",
    "Pos1 / Ende": "Position eins oder Ende",
    "Strg": "Steuerung", "Win": "Windows-Taste", "Umschalt": "Umschalt", "Super": "Super", "Eingabe": "Eingabe", "Druck": "Druck",
    "Meta": "Meta-Taste", "Bild ↑": "Bild aufwärts", "Bild ↓": "Bild abwärts"
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ── Kleine Helfer ─────────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad(n) { return String(n).padStart(2, "0"); }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  function normalize(value) {
    return String(value).toLowerCase().replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  /* Zweite Schreibweise für deutsche Umlaute: „zurück“ ist auch als „zurueck“ auffindbar. */
  function foldGerman(value) {
    return String(value).toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function readStore(key) { try { return window.localStorage.getItem(key); } catch (err) { return null; } }
  function writeStore(key, value) { try { window.localStorage.setItem(key, value); } catch (err) { /* privat / file:// */ } }

  function detectOS() {
    const saved = readStore(STORE_OS);
    if (saved === "mac" || saved === "win" || saved === "mint" || saved === "kde") return saved;
    const ua = navigator.userAgent || "";
    // Android meldet sich als „Linux“ – dort bleibt macOS die neutrale Voreinstellung.
    if (/android/i.test(ua)) return "mac";
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || ua;
    // Linux-Browser verraten nicht, ob Mint oder KDE Plasma läuft – Voreinstellung bleibt Mint.
    if (/linux|x11/i.test(platform)) return "mint";
    return /win/i.test(platform) ? "win" : "mac";
  }

  function loadFavorites() {
    try {
      const parsed = JSON.parse(readStore(STORE_FAV) || "[]");
      if (!Array.isArray(parsed)) return new Set();
      return new Set(parsed.filter((id) => shortcutById.has(id)));
    } catch (err) {
      return new Set();
    }
  }

  function getDesc(item, os) {
    if (typeof item.desc === "string") return item.desc;
    return item.desc[os] || item.desc.mac || item.desc.win || "";
  }

  function iconSvg(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  function keysLabel(steps) {
    if (!steps) return "kein Standard-Kürzel";
    return steps.map((step) => step.map((token) => SPEECH[token] || token).join(" plus ")).join(", dann ");
  }

  function keysSignature(steps) { return steps ? JSON.stringify(steps) : null; }

  function keysHTML(steps, variant) {
    if (!steps) {
      return '<span class="keys keys--manual keys--' + variant + '" role="img" aria-label="Kein Standard-Kürzel"><span class="key key--manual">Kein Standard-Kürzel</span></span>';
    }
    let html = '<span class="keys keys--' + variant + '" role="img" aria-label="' + escapeHtml(keysLabel(steps)) + '">';
    steps.forEach((step, stepIndex) => {
      if (stepIndex > 0) html += '<span class="keys__then" aria-hidden="true">dann</span>';
      html += '<span class="keys__step">';
      step.forEach((token, tokenIndex) => {
        const isWinKey = token === "Win";
        const isSymbol = /^[⌘⌥⇧⌃⌫⌦]+$/.test(token);
        const isCode = /^[0-9A-F]{4,6}$/.test(token);
        const cls = (tokenIndex === step.length - 1 ? "key key--main" : "key key--mod")
          + (isWinKey ? " key--win" : "")
          + (isSymbol ? " key--sym" : "")
          + (isCode ? " key--code" : "");
        html += '<kbd class="' + cls + '">' + (isWinKey ? WIN_KEY_HTML : escapeHtml(token)) + "</kbd>";
      });
      html += "</span>";
    });
    return html + "</span>";
  }

  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* Suchindex: Titel, Beschreibungen aller Systeme, Bereich, Keywords, Tastennamen */
  const haystack = new Map();
  shortcuts.forEach((item) => {
    const cat = categoryById.get(item.cat);
    const macKeys = item.keys.mac || [];
    const winKeys = item.keys.win || [];
    const mintKeys = item.keys.mint || [];
    const kdeKeys = item.keys.kde || [];
    const parts = [
      item.title, getDesc(item, "mac"), getDesc(item, "win"), getDesc(item, "mint"), getDesc(item, "kde"),
      cat.name, (item.keywords || []).join(" "),
      keysLabel(item.keys.mac), keysLabel(item.keys.win), keysLabel(item.keys.mint), keysLabel(item.keys.kde),
      macKeys.flat().join(" "), winKeys.flat().join(" "), mintKeys.flat().join(" "), kdeKeys.flat().join(" "),
      "mac", "macos", "windows", "win", "linux", "linux mint", "mint", "cinnamon",
      "kde", "kde plasma", "plasma"
    ];
    const raw = parts.join(" ");
    haystack.set(item.id, normalize(raw) + " " + foldGerman(raw));
  });

  /* ── Zustand ───────────────────────────────────────────────── */
  const state = {
    os: detectOS(),
    query: "",
    category: "all",
    savedOnly: false,
    favorites: loadFavorites(),
    spotIndex: 0,
    spotPaused: false
  };

  /* ── DOM-Referenzen ────────────────────────────────────────── */
  const html = document.documentElement;
  const groupsEl = $("#shortcutGroups");
  const emptyEl = $("#emptyState");
  const emptyIconEl = $("#emptyIcon");
  const emptyTitleEl = $("#emptyTitle");
  const emptyTextEl = $("#emptyText");
  const emptyResetBtn = $("#emptyReset");
  const resultsCountEl = $("#resultsCount");
  const filterChipsEl = $("#filterChips");
  const favFilterBtn = $("#favFilterBtn");
  const favFilterCountEl = $("#favFilterCount");
  const savedBtn = $("#savedBtn");
  const savedCountEl = $("#savedCount");
  const printBtn = $("#printBtn");
  const footerPrint = $("#footerPrint");
  const heroSearch = $("#heroSearch");
  const heroSearchForm = $("#heroSearchForm");
  const heroClear = $("#heroSearchClear");
  const listSearch = $("#listSearch");
  const listClear = $("#listSearchClear");
  const searchPeek = $("#searchPeek");
  const peekCount = $("#peekCount");
  const peekList = $("#peekList");
  const peekAll = $("#peekAll");
  const spotStage = $("#spotStage");
  const spotlight = $("#spotlight");
  const tickerTrack = $("#tickerTrack");
  const compareGrid = $("#compareGrid");
  const quizCard = $("#quizCard");
  const liveRegion = $("#liveRegion");
  const osButtons = $$(".os-option");
  const shortcutsSection = $("#shortcuts");

  function announce(message) {
    if (!liveRegion) return;
    liveRegion.textContent = "";
    window.setTimeout(() => { liveRegion.textContent = message; }, 30);
  }

  function scrollToShortcuts() {
    shortcutsSection.scrollIntoView({ block: "start" });
  }

  /* ── Filtern ───────────────────────────────────────────────── */
  function queryTokens(query) {
    return normalize(query).trim().split(/\s+/).filter(Boolean);
  }

  function matchesQuery(item, tokens) {
    if (!tokens.length) return true;
    const text = haystack.get(item.id) || "";
    return tokens.every((token) => text.indexOf(token) !== -1);
  }

  function visibleShortcuts() {
    const tokens = queryTokens(state.query);
    return shortcuts.filter((item) => {
      if (state.category !== "all" && item.cat !== state.category) return false;
      if (state.savedOnly && !state.favorites.has(item.id)) return false;
      return matchesQuery(item, tokens);
    });
  }

  function globalMatches(query) {
    const tokens = queryTokens(query);
    if (!tokens.length) return [];
    return shortcuts.filter((item) => matchesQuery(item, tokens));
  }

  function isFiltered() {
    return Boolean(state.query.trim()) || state.category !== "all" || state.savedOnly;
  }

  /* ── Karten & Liste ────────────────────────────────────────── */
  function cardHTML(item) {
    const cat = categoryById.get(item.cat);
    const saved = state.favorites.has(item.id);
    const title = escapeHtml(item.title);
    const starLabel = saved ? title + " vom Merkzettel entfernen" : title + " merken";
    return (
      '<article class="shortcut" style="--cat:' + cat.color + '" data-id="' + item.id + '">' +
        '<div class="shortcut__top">' +
          '<span class="shortcut__kicker">' + escapeHtml(cat.name) + "</span>" +
          '<button type="button" class="star-btn" data-fav="' + item.id + '" aria-pressed="' + saved + '" aria-label="' + starLabel + '" title="' + (saved ? "Vom Merkzettel entfernen" : "Zum Merkzettel hinzufügen") + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + STAR_PATH + '"/></svg>' +
          "</button>" +
        "</div>" +
        '<div class="shortcut__keys">' + keysHTML(item.keys[state.os], "card") + "</div>" +
        '<h4 class="shortcut__title">' + title + "</h4>" +
        '<p class="shortcut__desc">' + escapeHtml(getDesc(item, state.os)) + "</p>" +
      "</article>"
    );
  }

  function groupHTML(cat, items) {
    return (
      '<section class="cat-group" aria-labelledby="cat-' + cat.id + '">' +
        '<div class="cat-head">' +
          '<span class="cat-head__icon" style="--cat:' + cat.color + '">' + iconSvg(cat.icon) + "</span>" +
          '<span class="cat-head__num" aria-hidden="true">' + pad(cat.index + 1) + "</span>" +
          '<h3 class="cat-head__title" id="cat-' + cat.id + '">' + escapeHtml(cat.name) + "</h3>" +
          '<span class="cat-head__count" aria-label="' + items.length + ' Shortcuts">' + items.length + "</span>" +
          '<span class="cat-head__rule" aria-hidden="true"></span>' +
        "</div>" +
        '<div class="cat-grid">' + items.map(cardHTML).join("") + "</div>" +
      "</section>"
    );
  }

  function renderEmpty() {
    const query = state.query.trim();
    const noFavoritesAtAll = state.savedOnly && state.favorites.size === 0 && !query;
    let icon = "search";
    let title = "Nichts gefunden.";
    let text = "Versuch es mit einem anderen Stichwort oder hebe die Filter auf.";
    let button = "Filter zurücksetzen";

    if (noFavoritesAtAll) {
      icon = "star";
      title = "Noch nichts gemerkt.";
      text = "Tippe bei einem Shortcut auf den Stern – dann landet er hier in deinem persönlichen Merkzettel.";
      button = "Alle Shortcuts zeigen";
    } else if (query) {
      title = "Kein Treffer für „" + query + "“.";
      text = "Versuch es mit einem anderen Stichwort – oder setze die Filter zurück und stöbere durch alle " + TOTAL + " Shortcuts.";
    } else if (state.savedOnly) {
      title = "Keine gemerkten Shortcuts gefunden.";
      text = "In deinem Merkzettel passt gerade nichts. Setze die Filter zurück, um alle Shortcuts zu sehen.";
    }

    emptyIconEl.innerHTML = iconSvg(icon);
    emptyIconEl.classList.toggle("empty__icon--star", icon === "star");
    emptyTitleEl.textContent = title;
    emptyTextEl.textContent = text;
    emptyResetBtn.textContent = button;
  }

  function renderCards() {
    const list = visibleShortcuts();
    if (list.length) {
      groupsEl.innerHTML = categories
        .map((cat) => ({ cat: categoryById.get(cat.id), items: list.filter((item) => item.cat === cat.id) }))
        .filter((group) => group.items.length)
        .map((group) => groupHTML(group.cat, group.items))
        .join("");
      groupsEl.hidden = false;
      emptyEl.hidden = true;
    } else {
      groupsEl.innerHTML = "";
      groupsEl.hidden = true;
      renderEmpty();
      emptyEl.hidden = false;
    }

    const filtered = isFiltered();
    resultsCountEl.innerHTML = filtered
      ? "<strong>" + list.length + "</strong> von " + TOTAL + " Shortcuts"
      : "<strong>" + TOTAL + "</strong> Shortcuts in " + categories.length + " Bereichen";
    resultsCountEl.setAttribute("aria-label", filtered ? list.length + " von " + TOTAL + " Shortcuts werden angezeigt" : "Alle " + TOTAL + " Shortcuts werden angezeigt");

    updateChipStates();
    updateFavoriteChrome();
  }

  /* ── Chips, Merkzettel, Werkzeugleiste ─────────────────────── */
  function renderChips() {
    const counts = {};
    shortcuts.forEach((item) => { counts[item.cat] = (counts[item.cat] || 0) + 1; });
    let out = '<button type="button" class="chip" data-filter="all" aria-pressed="true">Alle <span class="chip__count">' + TOTAL + "</span></button>";
    categories.forEach((cat) => {
      out += '<button type="button" class="chip" data-filter="' + cat.id + '" aria-pressed="false">' + escapeHtml(cat.name) + ' <span class="chip__count">' + (counts[cat.id] || 0) + "</span></button>";
    });
    out += '<button type="button" class="chip chip--saved" data-filter="saved" aria-pressed="false"><svg class="icon icon--star" viewBox="0 0 24 24" aria-hidden="true"><path d="' + STAR_PATH + '"/></svg>Gemerkt <span class="chip__count" data-chip-count="saved">' + state.favorites.size + "</span></button>";
    filterChipsEl.innerHTML = out;
  }

  function updateChipStates() {
    $$(".chip", filterChipsEl).forEach((chip) => {
      const filter = chip.dataset.filter;
      let active = false;
      if (filter === "all") active = state.category === "all" && !state.savedOnly;
      else if (filter === "saved") active = state.savedOnly;
      else active = state.category === filter && !state.savedOnly;
      chip.setAttribute("aria-pressed", String(active));
    });
    const savedChipCount = $('[data-chip-count="saved"]', filterChipsEl);
    if (savedChipCount) savedChipCount.textContent = String(state.favorites.size);
  }

  function updateFavoriteChrome() {
    const count = state.favorites.size;
    if (savedCountEl) {
      savedCountEl.textContent = String(count);
      savedCountEl.hidden = count === 0;
    }
    if (favFilterCountEl) favFilterCountEl.textContent = String(count);
    if (savedBtn) {
      savedBtn.classList.toggle("is-active", state.savedOnly);
      savedBtn.setAttribute("aria-label", "Merkzettel anzeigen, " + count + (count === 1 ? " Shortcut" : " Shortcuts"));
    }
    if (favFilterBtn) favFilterBtn.setAttribute("aria-pressed", String(state.savedOnly));
    const savedChipCount = $('[data-chip-count="saved"]', filterChipsEl);
    if (savedChipCount) savedChipCount.textContent = String(count);
  }

  function toggleFavorite(id, sourceBtn) {
    const item = shortcutById.get(id);
    if (!item) return;
    const nowSaved = !state.favorites.has(id);
    if (nowSaved) state.favorites.add(id); else state.favorites.delete(id);
    writeStore(STORE_FAV, JSON.stringify(Array.from(state.favorites)));

    if (state.savedOnly) {
      const hadFocus = Boolean(sourceBtn && document.activeElement === sourceBtn);
      renderCards();
      if (hadFocus) {
        const next = groupsEl.querySelector(".star-btn") || emptyResetBtn;
        if (next) next.focus({ preventScroll: true });
      }
    } else {
      $$('.star-btn[data-fav="' + id + '"]', groupsEl).forEach((btn) => {
        btn.setAttribute("aria-pressed", String(nowSaved));
        btn.setAttribute("aria-label", item.title + (nowSaved ? " vom Merkzettel entfernen" : " merken"));
        btn.title = nowSaved ? "Vom Merkzettel entfernen" : "Zum Merkzettel hinzufügen";
      });
      updateFavoriteChrome();
    }
    announce(item.title + (nowSaved ? " zum Merkzettel hinzugefügt." : " vom Merkzettel entfernt."));
  }

  function showFavorites() {
    state.savedOnly = true;
    state.category = "all";
    state.query = "";
    syncInputs();
    hidePeek();
    renderCards();
    scrollToShortcuts();
  }

  /* ── Sucheingaben & Schnelltreffer ─────────────────────────── */
  let peekHideTimer = null;

  function syncInputs() {
    if (heroSearch.value !== state.query) heroSearch.value = state.query;
    if (listSearch.value !== state.query) listSearch.value = state.query;
    const hasQuery = state.query.length > 0;
    heroClear.hidden = !hasQuery;
    listClear.hidden = !hasQuery;
  }

  function hidePeek() {
    window.clearTimeout(peekHideTimer);
    searchPeek.hidden = true;
  }

  function openPeek() {
    const query = state.query.trim();
    if (!query) { hidePeek(); return; }
    const matches = globalMatches(query);
    peekCount.textContent = matches.length === 1 ? "1 Treffer" : matches.length + " Treffer";

    if (!matches.length) {
      peekList.innerHTML = '<p class="peek__empty">Nichts gefunden. Probier es zum Beispiel mit „Screenshot“, „Tab“, „Emoji“ oder „Ordner“.</p>';
      peekAll.hidden = true;
    } else {
      peekList.innerHTML = matches.slice(0, 3).map((item) => {
        const cat = categoryById.get(item.cat);
        return (
          '<button type="button" class="peek-item" data-peek-id="' + item.id + '">' +
            '<span class="peek-item__text"><span class="peek-item__title">' + escapeHtml(item.title) + '</span><span class="peek-item__cat">' + escapeHtml(cat.name) + "</span></span>" +
            keysHTML(item.keys[state.os], "peek") +
          "</button>"
        );
      }).join("");
      peekAll.hidden = false;
      peekAll.innerHTML = "Alle " + matches.length + " Treffer anzeigen " + '<span aria-hidden="true">↓</span>';
    }
    searchPeek.hidden = false;
  }

  function schedulePeekHide() {
    window.clearTimeout(peekHideTimer);
    peekHideTimer = window.setTimeout(() => {
      if (document.activeElement !== heroSearch && !searchPeek.contains(document.activeElement)) hidePeek();
    }, 140);
  }

  function handleHeroInput() {
    state.query = heroSearch.value;
    if (state.query.trim() && (state.category !== "all" || state.savedOnly)) {
      state.category = "all";
      state.savedOnly = false;
    }
    syncInputs();
    renderCards();
    openPeek();
  }

  function handleListInput() {
    state.query = listSearch.value;
    syncInputs();
    hidePeek();
    renderCards();
  }

  function clearSearch(which) {
    state.query = "";
    syncInputs();
    hidePeek();
    renderCards();
    if (which === "hero") heroSearch.focus(); else listSearch.focus();
  }

  function jumpToResults() {
    hidePeek();
    heroSearch.blur();
    scrollToShortcuts();
  }

  function applyQuick(query) {
    state.query = query;
    state.category = "all";
    state.savedOnly = false;
    syncInputs();
    hidePeek();
    renderCards();
    heroSearch.blur();
    scrollToShortcuts();
  }

  /* ── Laufband ──────────────────────────────────────────────── */
  function renderTicker() {
    const group = ticker.map((id, index) => {
      const item = shortcutById.get(id);
      if (!item) return "";
      return (index ? '<span class="ticker__sep" aria-hidden="true"></span>' : "") +
        '<span class="ticker__item">' + keysHTML(item.keys[state.os], "ticker") +
        '<span class="ticker__label">' + escapeHtml(item.title) + "</span></span>";
    }).join("");
    tickerTrack.innerHTML = '<div class="ticker__group">' + group + '</div><div class="ticker__group" aria-hidden="true">' + group + "</div>";
  }

  /* ── Spotlight-Karussell ───────────────────────────────────── */
  let spotTimer = null;

  function renderSpotlight() {
    const total = featured.length;
    const item = shortcutById.get(featured[state.spotIndex]);
    if (!item) return;
    const cat = categoryById.get(item.cat);
    const dots = featured.map((id, index) => {
      const f = shortcutById.get(id);
      return '<button type="button" class="spot__dot" data-spot="' + index + '" aria-label="Shortcut ' + (index + 1) + ": " + escapeHtml(f.title) + '" aria-current="' + (index === state.spotIndex ? "true" : "false") + '"></button>';
    }).join("");

    spotlight.innerHTML =
      '<div class="spot-in">' +
        '<div class="spot__top">' +
          '<span class="spot__cat"><span class="spot__cat-icon" style="--cat:' + cat.color + '">' + iconSvg(cat.icon) + "</span>" + escapeHtml(cat.name) + "</span>" +
          '<span class="spot__count"><b>' + pad(state.spotIndex + 1) + "</b> / " + pad(total) + "</span>" +
        "</div>" +
        '<div class="spot__keys">' + keysHTML(item.keys[state.os], "spot") + "</div>" +
        '<p class="spot__title">' + escapeHtml(item.title) + "</p>" +
        '<p class="spot__desc">' + escapeHtml(getDesc(item, state.os)) + "</p>" +
        '<div class="spot__foot">' +
          '<span class="spot__os"><span class="spot__os-dot" aria-hidden="true"></span>Für ' + OS_LABEL[state.os] + "</span>" +
          '<div class="spot__controls">' +
            '<button type="button" class="spot__arrow spot__arrow--prev" aria-label="Vorheriger Shortcut"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
            '<div class="spot__dots" role="group" aria-label="Shortcut auswählen">' + dots + "</div>" +
            '<button type="button" class="spot__arrow spot__arrow--next" aria-label="Nächster Shortcut"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>' +
          "</div>" +
        "</div>" +
      "</div>";
  }

  function stopSpotTimer() {
    if (spotTimer !== null) { window.clearInterval(spotTimer); spotTimer = null; }
  }

  function startSpotTimer() {
    stopSpotTimer();
    if (state.spotPaused || reduceMotion.matches) return;
    spotTimer = window.setInterval(() => {
      if (document.hidden || state.spotPaused) return;
      state.spotIndex = (state.spotIndex + 1) % featured.length;
      renderSpotlight();
    }, 7000);
  }

  function goSpot(index) {
    const total = featured.length;
    state.spotIndex = ((index % total) + total) % total;
    renderSpotlight();
    startSpotTimer();
  }

  /* ── Vergleichstabelle ─────────────────────────────────────── */
  const COMPARE_SIDES = [
    { os: "mac", label: "Mac" },
    { os: "win", label: "Windows" },
    { os: "mint", label: "Linux Mint" },
    { os: "kde", label: "KDE Plasma" }
  ];

  function renderCompare() {
    compareGrid.innerHTML = compare.map((id, index) => {
      const item = shortcutById.get(id);
      if (!item) return "";
      const sides = COMPARE_SIDES.map((side) =>
        '<div class="translation__side translation__side--' + side.os + '">' +
          '<span class="translation__os"><span class="translation__dot" aria-hidden="true"></span>' + side.label + "</span>" +
          keysHTML(item.keys[side.os], "compare") +
        "</div>"
      ).join("");
      return (
        '<article class="translation">' +
          '<div class="translation__top"><h3 class="translation__title">' + escapeHtml(item.title) + '</h3><span class="translation__num" aria-hidden="true">' + pad(index + 1) + "</span></div>" +
          '<div class="translation__keys">' + sides + "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ── Trockenübung ──────────────────────────────────────────── */
  const quizState = { questions: [], index: 0, score: 0, results: [], answered: null, complete: false };

  function buildQuestion(entry) {
    const item = shortcutById.get(entry.id);
    const correctSteps = item.keys[state.os];
    const correctSig = keysSignature(correctSteps);
    const seen = new Set([correctSig]);
    const distractors = [];
    shuffle(shortcuts).some((candidate) => {
      if (candidate.id === item.id) return false;
      const sig = keysSignature(candidate.keys[state.os]);
      if (!sig || seen.has(sig)) return false;
      seen.add(sig);
      distractors.push({ sig, steps: candidate.keys[state.os], correct: false });
      return distractors.length === 3;
    });
    const options = shuffle([{ sig: correctSig, steps: correctSteps, correct: true }].concat(distractors));
    return { id: entry.id, prompt: entry.prompt, item, options };
  }

  function startQuiz() {
    const pool = quiz.filter((entry) => {
      const item = shortcutById.get(entry.id);
      return Boolean(item && item.keys[state.os]);
    });
    quizState.questions = shuffle(pool).slice(0, Math.min(MAX_QUIZ, pool.length)).map(buildQuestion);
    quizState.index = 0;
    quizState.score = 0;
    quizState.results = [];
    quizState.answered = null;
    quizState.complete = false;
  }

  function segmentHTML() {
    return quizState.questions.map((q, index) => {
      let cls = "quiz__seg";
      if (index < quizState.results.length) cls += quizState.results[index] ? " is-correct" : " is-wrong";
      else if (index === quizState.index && !quizState.complete) cls += " is-current";
      return '<span class="' + cls + '"></span>';
    }).join("");
  }

  function quizTopHTML(counter, scoreText, roundDone) {
    return (
      '<div class="quiz__top">' +
        '<span class="quiz__counter">' + counter + "</span>" +
        '<div class="quiz__segs" role="progressbar" aria-label="Fortschritt der Runde" aria-valuemin="0" aria-valuemax="' + quizState.questions.length + '" aria-valuenow="' + (roundDone ? quizState.questions.length : quizState.results.length) + '">' + segmentHTML() + "</div>" +
        '<span class="quiz__score">' + scoreText + "</span>" +
      "</div>"
    );
  }

  function feedbackHTML(question) {
    const answered = quizState.answered;
    const item = question.item;
    if (!answered) {
      return (
        '<div class="quiz__feedback">' +
          '<div class="quiz__feedback-main"><span class="quiz__feedback-icon" aria-hidden="true">?</span>' +
            '<div><p class="quiz__feedback-title">Deine Antwort zählt.</p><p class="quiz__feedback-text">Wähle eine der vier Kombinationen – du kannst nichts kaputt machen.</p></div>' +
          "</div>" +
        "</div>"
      );
    }
    const last = quizState.index === quizState.questions.length - 1;
    const nextLabel = last ? "Ergebnis ansehen" : "Nächste Frage";
    const icon = answered.correct ? "✓" : "×";
    const title = answered.correct ? "Richtig!" : "Nicht ganz.";
    const text = answered.correct
      ? escapeHtml(getDesc(item, state.os))
      : "Richtig wäre " + escapeHtml(item.title) + ": " + escapeHtml(getDesc(item, state.os));
    return (
      '<div class="quiz__feedback ' + (answered.correct ? "is-correct" : "is-wrong") + '">' +
        '<div class="quiz__feedback-main"><span class="quiz__feedback-icon" aria-hidden="true">' + icon + "</span>" +
          '<div><p class="quiz__feedback-title">' + title + '</p><p class="quiz__feedback-text">' + text + "</p></div>" +
        "</div>" +
        '<button type="button" class="btn btn--ink quiz__next" data-quiz-next>' + nextLabel + "</button>" +
      "</div>"
    );
  }

  function renderQuizQuestion() {
    const question = quizState.questions[quizState.index];
    const answered = quizState.answered;
    const letters = ["A", "B", "C", "D"];
    const optionsHTML = question.options.map((option, index) => {
      let cls = "quiz-option";
      if (answered) {
        if (option.correct) cls += " is-correct";
        else if (answered.selected === index) cls += " is-wrong";
        else cls += " is-dim";
      }
      return (
        '<button type="button" class="' + cls + '" data-option="' + index + '"' + (answered ? " disabled" : "") + ">" +
          '<span class="quiz-option__letter" aria-hidden="true">' + letters[index] + "</span>" +
          keysHTML(option.steps, "option") +
        "</button>"
      );
    }).join("");

    quizCard.innerHTML =
      quizTopHTML("<b>Frage " + (quizState.index + 1) + "</b> von " + quizState.questions.length, quizState.score + " richtig", false) +
      '<div class="quiz__body">' +
        '<h3 class="quiz__question">' + escapeHtml(question.prompt) + "</h3>" +
        '<p class="quiz__sub">Welche Tasten drückst du ' + OS_DATIVE[state.os] + "? Wähle eine Antwort.</p>" +
        '<div class="quiz__options" role="group" aria-label="Antwortmöglichkeiten">' + optionsHTML + "</div>" +
        feedbackHTML(question) +
      "</div>";
  }

  function resultCopy(score, total) {
    if (score === total) {
      return { title: "Perfekt – alle sitzen!", text: "Sechs von sechs: Du brauchst keinen Spickzettel mehr – höchstens als Bestätigung." };
    }
    if (score >= total - 2) {
      return { title: "Stark! Fast alles sitzt.", text: "Ein, zwei Griffe sind noch wackelig. Schau sie dir kurz im Spickzettel an und starte eine neue Runde." };
    }
    if (score >= 2) {
      return { title: "Gute Basis!", text: "Die Hälfte sitzt schon. Mit dem Spickzettel neben dir wird der Rest schnell automatisch." };
    }
    return { title: "Noch Luft nach oben.", text: "Kein Stress – die Basics sind schnell gelernt. Schau dir die ersten Karten an und probier es gleich noch einmal." };
  }

  function renderQuizResult() {
    const score = quizState.score;
    const total = quizState.questions.length;
    const copy = resultCopy(score, total);
    quizCard.innerHTML =
      quizTopHTML("<b>Runde beendet</b>", score + " / " + total + " richtig", true) +
      '<div class="quiz__body">' +
        '<div class="quiz-result">' +
          '<div class="quiz-result__score" aria-hidden="true"><span>' + score + "/" + total + "<small>richtig</small></span></div>" +
          '<h3 class="quiz-result__title">' + copy.title + "</h3>" +
          '<p class="quiz-result__text">' + copy.text + "</p>" +
          '<div class="quiz-result__actions">' +
            '<button type="button" class="btn btn--ink" data-quiz-restart>Nochmal üben</button>' +
            '<a class="btn btn--card" href="#shortcuts">Zum Spickzettel</a>' +
          "</div>" +
        "</div>" +
      "</div>";
  }

  function renderQuiz() {
    if (quizState.complete) renderQuizResult();
    else renderQuizQuestion();
  }

  function resetQuiz() {
    startQuiz();
    renderQuiz();
  }

  function focusQuiz(selector) {
    window.requestAnimationFrame(() => {
      const el = quizCard.querySelector(selector);
      if (el) el.focus({ preventScroll: true });
    });
  }

  function answerQuiz(optionIndex) {
    if (quizState.answered) return;
    const question = quizState.questions[quizState.index];
    const option = question.options[optionIndex];
    if (!option) return;
    quizState.answered = { selected: optionIndex, correct: option.correct };
    quizState.results.push(option.correct);
    if (option.correct) quizState.score += 1;
    renderQuiz();
    focusQuiz("[data-quiz-next]");
    announce(option.correct ? "Richtig." : "Nicht ganz. Richtig wäre " + question.item.title + ".");
  }

  function nextQuiz() {
    if (!quizState.answered) return;
    if (quizState.index >= quizState.questions.length - 1) {
      quizState.complete = true;
      renderQuiz();
      announce("Runde beendet. " + quizState.score + " von " + quizState.questions.length + " richtig.");
      focusQuiz("[data-quiz-restart]");
    } else {
      quizState.index += 1;
      quizState.answered = null;
      renderQuiz();
      focusQuiz(".quiz-option");
    }
  }

  /* ── Betriebssystem wechseln ───────────────────────────────── */
  function applyOS(os, options) {
    const opts = options || {};
    if (!OS_LABEL[os]) return;
    const changed = os !== state.os;
    if (!changed && !opts.force) return;

    state.os = os;
    html.dataset.os = os;
    writeStore(STORE_OS, os);
    osButtons.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.os === os)));
    $$(".brand__mark").forEach((el) => {
      el.innerHTML = BRAND_MARKS[os];
      el.dataset.os = os;
    });
    $$(".js-os-label").forEach((el) => { el.textContent = OS_LABEL[os]; });

    renderCards();
    renderTicker();
    renderSpotlight();
    if (!searchPeek.hidden) openPeek();
    startSpotTimer();
    resetQuiz();

    if (opts.announce && changed) announce("Ansicht auf " + OS_LABEL[os] + " umgestellt.");
  }

  /* ── Ereignisse ────────────────────────────────────────────── */
  osButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyOS(btn.dataset.os, { announce: true }));
  });

  filterChipsEl.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    const filter = chip.dataset.filter;
    if (filter === "all") {
      state.category = "all";
      state.savedOnly = false;
    } else if (filter === "saved") {
      state.savedOnly = !state.savedOnly;
      if (state.savedOnly) state.category = "all";
    } else {
      state.category = filter;
      state.savedOnly = false;
    }
    hidePeek();
    renderCards();
  });

  favFilterBtn.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    if (state.savedOnly) state.category = "all";
    renderCards();
  });

  savedBtn.addEventListener("click", showFavorites);

  groupsEl.addEventListener("click", (event) => {
    const star = event.target.closest(".star-btn");
    if (star) toggleFavorite(star.dataset.fav, star);
  });

  emptyResetBtn.addEventListener("click", () => {
    state.query = "";
    state.category = "all";
    state.savedOnly = false;
    syncInputs();
    hidePeek();
    renderCards();
    listSearch.focus({ preventScroll: true });
  });

  printBtn.addEventListener("click", () => window.print());
  footerPrint.addEventListener("click", () => window.print());

  /* Hero-Suche */
  heroSearch.addEventListener("input", handleHeroInput);
  heroSearch.addEventListener("focus", () => { if (state.query.trim()) openPeek(); });
  heroSearch.addEventListener("blur", schedulePeekHide);
  heroClear.addEventListener("click", () => clearSearch("hero"));
  heroSearchForm.addEventListener("submit", (event) => { event.preventDefault(); jumpToResults(); });

  heroSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      jumpToResults();
    } else if (event.key === "Escape") {
      event.preventDefault();
      if (state.query) clearSearch("hero");
      else { hidePeek(); heroSearch.blur(); }
    }
  });

  searchPeek.addEventListener("click", (event) => {
    const item = event.target.closest("[data-peek-id]");
    if (item) {
      const shortcut = shortcutById.get(item.dataset.peekId);
      if (!shortcut) return;
      state.query = shortcut.title;
      state.category = "all";
      state.savedOnly = false;
      syncInputs();
      hidePeek();
      renderCards();
      heroSearch.blur();
      scrollToShortcuts();
      return;
    }
    if (event.target.closest("#peekAll")) jumpToResults();
  });

  /* Toolbar-Suche */
  listSearch.addEventListener("input", handleListInput);
  listClear.addEventListener("click", () => {
    state.query = "";
    syncInputs();
    hidePeek();
    renderCards();
    listSearch.focus();
  });
  listSearch.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (state.query) {
        state.query = "";
        syncInputs();
        renderCards();
      } else {
        listSearch.blur();
      }
    }
  });

  $$(".quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => applyQuick(chip.dataset.quick || ""));
  });

  /* Spotlight: Pfeile, Punkte, Pause bei Hover/Fokus */
  spotStage.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-spot]");
    if (dot) { goSpot(Number(dot.dataset.spot)); return; }
    if (event.target.closest(".spot__arrow--prev")) { goSpot(state.spotIndex - 1); return; }
    if (event.target.closest(".spot__arrow--next")) goSpot(state.spotIndex + 1);
  });
  spotStage.addEventListener("mouseenter", () => { state.spotPaused = true; stopSpotTimer(); });
  spotStage.addEventListener("mouseleave", () => { state.spotPaused = false; startSpotTimer(); });
  spotStage.addEventListener("focusin", () => { state.spotPaused = true; stopSpotTimer(); });
  spotStage.addEventListener("focusout", (event) => {
    if (!spotStage.contains(event.relatedTarget)) { state.spotPaused = false; startSpotTimer(); }
  });
  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", () => startSpotTimer());
  } else if (typeof reduceMotion.addListener === "function") {
    reduceMotion.addListener(() => startSpotTimer());
  }

  /* Quiz */
  quizCard.addEventListener("click", (event) => {
    const option = event.target.closest(".quiz-option");
    if (option && !option.disabled) { answerQuiz(Number(option.dataset.option)); return; }
    if (event.target.closest("[data-quiz-next]")) { nextQuiz(); return; }
    if (event.target.closest("[data-quiz-restart]")) {
      startQuiz();
      renderQuiz();
      focusQuiz(".quiz-option");
    }
  });

  /* Seitenshortcuts: /, 1, 2, 3, 4, Esc */
  function isTypingTarget(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
  }

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
    if (isTypingTarget(event.target)) return;

    if (event.key === "/") {
      event.preventDefault();
      const rect = shortcutsSection.getBoundingClientRect();
      const useListSearch = rect.top < window.innerHeight * 0.35;
      const target = useListSearch ? listSearch : heroSearch;
      target.focus();
      if (useListSearch) target.select();
      else if (state.query.trim()) openPeek();
    } else if (KEY_TO_OS[event.key]) {
      applyOS(KEY_TO_OS[event.key], { announce: true });
    } else if (event.key === "Escape") {
      if (!searchPeek.hidden) hidePeek();
      else if (state.query) {
        state.query = "";
        syncInputs();
        renderCards();
      }
    }
  });

  /* ── Start ─────────────────────────────────────────────────── */
  $$(".js-total").forEach((el) => { el.textContent = String(TOTAL); });
  renderChips();
  renderCompare();
  applyOS(state.os, { force: true, announce: false });
  syncInputs();
})();
