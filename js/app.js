/* ============================================================
   Sparklink Stars Translations — app
   Plain JavaScript, no build step, no external libraries.
   Content lives in data/*.js — you should not need to edit this
   file to add translations.
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var CHARACTERS = window.CHARACTERS || {};
  var STORIES = window.STORIES || {};
  var CALLS = window.CALLS || [];
  var SHARESTAR = window.SHARESTAR || [];

  var SECTION_ORDER = ["personal", "memory", "calls", "event", "sharestar"];
  var STORY_SECTIONS = ["personal", "memory", "event"];

  var app = document.getElementById("app");
  var currentAudio = null;

  /* ---------------- Helpers ---------------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function cm(value) {
    return encodeURIComponent(String(value));
  }

  function visibleSection(key) {
    var s = SITE.sections && SITE.sections[key];
    return !!(s && s.visible !== false);
  }

  function section(key) {
    return (SITE.sections && SITE.sections[key]) || { label: key, short: key, blurb: "", desc: "" };
  }

  function sectionHref(key) {
    if (key === "calls") return "#/calls";
    if (key === "sharestar") return "#/sharestar";
    return "#/story/" + cm(key);
  }

  function fmtTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) return "0:00";
    var m = Math.floor(seconds / 60);
    var s = Math.floor(seconds % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  // Pick a readable text color for a background hex color.
  function inkOn(hex) {
    var h = String(hex || "").replace("#", "");
    if (h.length === 3) h = h.replace(/./g, function (c) { return c + c; });
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return "#22303a";
    function lin(v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    var L = 0.2126 * lin(parseInt(h.slice(0, 2), 16)) +
            0.7152 * lin(parseInt(h.slice(2, 4), 16)) +
            0.0722 * lin(parseInt(h.slice(4, 6), 16));
    return L > 0.19 ? "#22303a" : "#ffffff";
  }

  /* ---------------- Data lookups ---------------- */

  function charInfo(id) {
    var c = CHARACTERS[id] || {};
    var name = c.name || id || "Unknown";
    return {
      id: id,
      name: name,
      color: c.color || "#efebe0",
      team: c.team || "",
      teamColor: c.teamColor || "",
      image: c.image || "",
      handle: c.handle || "@" + String(id || "unknown").replace(/-/g, "_")
    };
  }

  function visibleChapters(entry) {
    return (entry.chapters || []).filter(function (ch) { return ch && ch.hidden !== true; });
  }

  function entryInfo(cat, entry) {
    var chapters = visibleChapters(entry);
    if (cat === "event") {
      return {
        id: entry.id,
        name: entry.name || "Event",
        color: entry.color || "#8ac8cf",
        image: entry.image || "",
        sub: entry.subtitle || "",
        team: "",
        teamColor: "",
        chapters: chapters
      };
    }
    var c = charInfo(entry.id);
    return {
      id: entry.id,
      name: entry.name || c.name,
      color: entry.color || c.color,
      image: entry.image || c.image,
      sub: entry.subtitle || "",
      team: entry.team || c.team,
      teamColor: entry.teamColor || c.teamColor,
      chapters: chapters
    };
  }

  function visibleCallEntries() {
    return CALLS.filter(function (e) { return e && e.hidden !== true; }).map(function (e) {
      return {
        id: e.id,
        calls: (e.calls || []).filter(function (c) { return c && c.hidden !== true; })
      };
    }).filter(function (e) { return e.calls.length > 0; });
  }

  /* ---------------- SVG bits ---------------- */

  function icon(name) {
    var icons = {
      play: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
      pause: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="7" y="5" width="3.6" height="14" rx="1" fill="currentColor"/><rect x="13.4" y="5" width="3.6" height="14" rx="1" fill="currentColor"/></svg>',
      stop: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
      sparkle: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 1.8l2.1 6.4 6.4 2.1-6.4 2.1L12 18.8l-2.1-6.4-6.4-2.1 6.4-2.1z" fill="currentColor"/></svg>',
      wave: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 12h2l2-7 3 14 3-18 3 14 2-3h3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      clock: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    };
    return icons[name] || "";
  }

  function sparkleSVG(cls) {
    return '<span class="' + cls + '" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 1.6l2.2 6.6 6.6 2.2-6.6 2.2L12 19.2l-2.2-6.6L3.2 10.4l6.6-2.2z" fill="currentColor"/><circle cx="19.6" cy="4.6" r="1.5" fill="currentColor"/><circle cx="4.4" cy="18.4" r="1.1" fill="currentColor"/></svg></span>';
  }

  function bigWaveSVG() {
    return '<svg viewBox="0 0 420 96" role="img" aria-label="Decorative wave"><path d="M14 34 C 96 4, 172 8, 232 34 S 352 70, 406 30 L 404 56 C 340 94, 268 86, 204 62 S 92 30, 16 62 Z" fill="#8ac8cf"/></svg>';
  }

  function pillarArt(variant) {
    if (variant === 0) {
      return '<svg viewBox="0 0 140 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<path d="M-30 96 C 38 62, 104 88, 116 142 C 126 190, 70 224, 24 212 C -8 202, -26 160, -30 96 Z" fill="#f7c3bf"/>' +
        '<circle cx="96" cy="330" r="26" fill="#8ac8cf"/><circle cx="96" cy="330" r="10" fill="#fdfbf7" opacity=".8"/>' +
        '<path d="M-10 410 C 30 390, 70 392, 110 414" fill="none" stroke="#f7c3bf" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M-10 436 C 30 416, 70 418, 110 440" fill="none" stroke="#8ac8cf" stroke-width="10" stroke-linecap="round"/>' +
        '<g fill="#8ac8cf" opacity=".65"><circle cx="30" cy="520" r="3"/><circle cx="50" cy="520" r="3"/><circle cx="70" cy="520" r="3"/><circle cx="90" cy="520" r="3"/><circle cx="110" cy="520" r="3"/><circle cx="40" cy="540" r="3"/><circle cx="60" cy="540" r="3"/><circle cx="80" cy="540" r="3"/><circle cx="100" cy="540" r="3"/></g>' +
        '<path d="M20 640 C 60 612, 104 630, 120 668 C 134 704, 96 742, 52 738 C 18 734, 0 698, 20 640 Z" fill="#8ac8cf" opacity=".85"/>' +
        '<path d="M36 660 C 62 640, 92 656, 98 680 C 104 704, 78 722, 54 718 C 34 714, 24 688, 36 660 Z" fill="#efebe0" opacity=".6"/>' +
        '<path d="M-10 776 q 34 -18 68 0 t 68 0" fill="none" stroke="#f7c3bf" stroke-width="9" stroke-linecap="round"/>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 140 820" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<path d="M170 120 C 104 88, 34 116, 26 170 C 18 218, 74 248, 118 234 C 150 222, 168 182, 170 120 Z" fill="#8ac8cf" opacity=".9"/>' +
      '<path d="M-10 350 C 30 332, 72 334, 112 356" fill="none" stroke="#f7c3bf" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M-10 376 C 30 358, 72 360, 112 382" fill="none" stroke="#8ac8cf" stroke-width="10" stroke-linecap="round"/>' +
      '<circle cx="44" cy="456" r="24" fill="#f7c3bf"/><circle cx="44" cy="456" r="9" fill="#fdfbf7" opacity=".8"/>' +
      '<g fill="#f7c3bf" opacity=".75"><circle cx="30" cy="560" r="3"/><circle cx="50" cy="560" r="3"/><circle cx="70" cy="560" r="3"/><circle cx="90" cy="560" r="3"/><circle cx="110" cy="560" r="3"/><circle cx="40" cy="580" r="3"/><circle cx="60" cy="580" r="3"/><circle cx="80" cy="580" r="3"/><circle cx="100" cy="580" r="3"/></g>' +
      '<path d="M118 640 C 78 612, 34 632, 22 670 C 10 706, 48 740, 92 734 C 126 728, 144 692, 118 640 Z" fill="#f7c3bf"/>' +
      '<path d="M98 662 C 74 644, 46 658, 40 682 C 34 704, 58 722, 84 718 C 104 714, 112 688, 98 662 Z" fill="#efebe0" opacity=".6"/>' +
      '<path d="M-10 780 C 30 762, 70 762, 112 784" fill="none" stroke="#8ac8cf" stroke-width="9" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* ---------------- Shared pieces ---------------- */

  function portraitHTML(info, cls) {
    var initial = esc(((info.name || "?").trim().charAt(0) || "?").toUpperCase());
    var spark = sparkleSVG("portrait-sparkle");
    var style = '--c:' + esc(info.color) + ';--on:' + esc(inkOn(info.color));
    if (info.image) {
      return '<span class="' + cls + '" style="' + style + '"><img src="' + esc(info.image) + '" alt="' + esc(info.name) + '">' + spark + '</span>';
    }
    return '<span class="' + cls + '" style="' + style + '" aria-hidden="true"><span class="portrait-initial">' + initial + '</span>' + spark + '</span>';
  }

  function avatarHTML(id, cls) {
    var c = charInfo(id);
    var style = '--c:' + esc(c.color) + ';--on:' + esc(inkOn(c.color));
    if (c.image) {
      return '<span class="' + cls + '" style="' + style + '"><img src="' + esc(c.image) + '" alt="' + esc(c.name) + '"></span>';
    }
    return '<span class="' + cls + '" style="' + style + '" aria-hidden="true">' + esc(((c.name || "?").trim().charAt(0) || "?").toUpperCase()) + '</span>';
  }

  function miniAvatar(c) {
    if (c.image) {
      return '<span class="avatar-mini"><img src="' + esc(c.image) + '" alt=""></span>';
    }
    return '<span class="avatar-mini" style="--c:' + esc(c.color) + ';--on:' + esc(inkOn(c.color)) + '" aria-hidden="true">' + esc(((c.name || "?").trim().charAt(0) || "?").toUpperCase()) + '</span>';
  }

  function teamPill(info, cls) {
    if (!info.team) return "";
    return '<span class="' + cls + '" style="background:' + esc(info.teamColor || "#efebe0") + ';color:' + esc(inkOn(info.teamColor || "#efebe0")) + '">' + esc(info.team) + '</span>';
  }

  function crumbs(items) {
    var parts = items.map(function (item, i) {
      var label = item[0];
      var href = item[1];
      var last = i === items.length - 1;
      if (href && !last) return '<a href="' + href + '">' + esc(label) + '</a>';
      return '<span class="' + (last ? "here" : "") + '"' + (last ? ' aria-current="page"' : "") + '>' + esc(label) + '</span>';
    });
    return '<nav class="crumbs" aria-label="Breadcrumb">' + parts.join('<span class="sep" aria-hidden="true">›</span>') + '</nav>';
  }

  /* ---------------- Shell ---------------- */

  function renderShell(activeKey, contentHTML, title) {
    var nav = SECTION_ORDER.filter(visibleSection).map(function (key) {
      var s = section(key);
      var active = activeKey === key;
      return '<a href="' + sectionHref(key) + '"' + (active ? ' class="active" aria-current="page"' : "") + '>' + esc(s.short || s.label) + '</a>';
    }).join("");

    app.innerHTML =
      '<header class="site-header">' +
        '<div class="header-inner">' +
          '<a class="brand" href="#/">' +
            sparkleSVG("brand-mark") +
            '<span class="brand-text">' +
              '<span class="brand-title">' + esc(SITE.gameTitle || "Sparklink Stars") + '</span>' +
              '<span class="brand-sub">' + esc(SITE.siteSub || "Story Translations") + '</span>' +
            '</span>' +
          '</a>' +
          '<nav class="site-nav" aria-label="Main navigation">' + nav + '</nav>' +
        '</div>' +
      '</header>' +
      contentHTML +
      '<footer class="site-footer">' +
        '<div class="footer-inner">' +
          '<p class="disclaimer">' + esc(SITE.disclaimer || "") + '</p>' +
          '<span class="credit-box">' + esc(SITE.credit || "") + '</span>' +
        '</div>' +
      '</footer>';

    var base = [SITE.gameTitle, SITE.siteSub].filter(Boolean).join(" · ");
    document.title = title ? title + " · " + base : base;
    window.scrollTo(0, 0);
  }

  /* ---------------- Pages ---------------- */

  function renderHome() {
    var keys = SECTION_ORDER.filter(visibleSection);
    var cards = keys.map(function (key, i) {
      var s = section(key);
      return '<a class="index-card" href="' + sectionHref(key) + '">' +
        '<span class="index-num" aria-hidden="true">' + String(i + 1).padStart(2, "0") + '</span>' +
        '<span class="index-text">' +
          '<span class="index-title">' + esc(s.label) + '</span>' +
          '<span class="index-desc">' + esc(s.blurb || "") + '</span>' +
        '</span>' +
        '<span class="index-arrow" aria-hidden="true">→</span>' +
      '</a>';
    }).join("");

    var content =
      '<main class="page home-page">' +
        '<div class="home-wrap">' +
          '<aside class="deco-pillar left" aria-hidden="true">' + pillarArt(0) + '<span class="pillar-label">Sparklink Stars</span></aside>' +
          '<section class="home-center">' +
            '<div class="hero">' +
              sparkleSVG("sparkle s1") + sparkleSVG("sparkle s2") + sparkleSVG("sparkle s3") +
              '<div class="hero-wave">' + bigWaveSVG() + '</div>' +
              '<h1>' + esc(SITE.gameTitle || "Sparklink Stars") + '</h1>' +
              '<div class="hero-sub">' + esc(SITE.siteSub || "Story Translations") + '</div>' +
              '<p class="hero-tagline">' + esc(SITE.heroTagline || "") + '</p>' +
            '</div>' +
            '<div class="index-block">' +
              '<div class="index-label">Index</div>' +
              '<nav class="index-list" aria-label="Sections">' +
                (cards || '<p class="empty-note">No sections are visible right now.</p>') +
              '</nav>' +
            '</div>' +
          '</section>' +
          '<aside class="deco-pillar right" aria-hidden="true">' + pillarArt(1) + '<span class="pillar-label">Story Translations</span></aside>' +
        '</div>' +
      '</main>';

    renderShell("home", content, "");
  }

  function validStoryCategory(cat) {
    return STORY_SECTIONS.indexOf(cat) !== -1 && visibleSection(cat) && !!STORIES[cat];
  }

  function renderCategory(cat) {
    if (!validStoryCategory(cat)) return renderNotFound();
    var s = section(cat);
    var entries = (STORIES[cat] || []).filter(function (e) { return e && e.hidden !== true; });
    var cards = entries.map(function (entry) {
      var info = entryInfo(cat, entry);
      var meta = info.chapters.length
        ? '<span class="char-meta">' + info.chapters.length + ' chapter' + (info.chapters.length === 1 ? "" : "s") + '</span>'
        : '<span class="char-meta soon">Chapters coming soon</span>';
      return '<a class="character-card" href="#/story/' + cm(cat) + '/' + cm(entry.id) + '">' +
        portraitHTML(info, "char-portrait") +
        '<span class="char-name">' + esc(info.name) + '</span>' +
        teamPill(info, "char-team") +
        meta +
      '</a>';
    }).join("");

    var content =
      '<main class="page">' +
        crumbs([["Home", "#/"], [s.label]]) +
        '<header class="page-head">' +
          '<span class="page-kicker">Index</span>' +
          '<h1>' + esc(s.label) + '</h1>' +
          '<p class="page-desc">' + esc(s.desc || "") + '</p>' +
        '</header>' +
        (cards ? '<div class="card-grid">' + cards + '</div>' : '<p class="empty-note">Nothing here yet — check back later.</p>') +
      '</main>';

    renderShell(cat, content, s.label);
  }

  function findEntry(cat, entryId) {
    return (STORIES[cat] || []).find(function (e) { return e && e.id === entryId && e.hidden !== true; });
  }

  function renderToc(cat, entryId) {
    if (!validStoryCategory(cat)) return renderNotFound();
    var entry = findEntry(cat, entryId);
    if (!entry) return renderNotFound();
    var s = section(cat);
    var info = entryInfo(cat, entry);

    var items = info.chapters.map(function (ch, i) {
      return '<li><a href="#/story/' + cm(cat) + '/' + cm(entry.id) + '/' + cm(ch.id) + '">' +
        '<span class="toc-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="toc-title">' + esc(ch.title || "Chapter " + (i + 1)) + '</span>' +
        '<span class="toc-arrow" aria-hidden="true">→</span>' +
      '</a></li>';
    }).join("");

    var content =
      '<main class="page">' +
        crumbs([["Home", "#/"], [s.label, '#/story/' + cm(cat)], [info.name]]) +
        '<header class="page-head entity-head">' +
          portraitHTML(info, "entity-avatar") +
          '<div>' +
            '<div class="head-tags"><span class="page-kicker">' + esc(s.label) + '</span>' + teamPill(info, "team-pill") + '</div>' +
            '<h1>' + esc(info.name) + '</h1>' +
            (info.sub ? '<p class="page-desc">' + esc(info.sub) + '</p>' : "") +
          '</div>' +
        '</header>' +
        '<section class="toc-card">' +
          '<h2 class="toc-heading">Table of contents</h2>' +
          (items ? '<ol class="toc-list">' + items + '</ol>' : '<p class="empty-note">Chapters for this page haven\'t been added yet.</p>') +
        '</section>' +
      '</main>';

    renderShell(cat, content, info.name + " · " + s.label);
  }

  function renderLine(line) {
    if (!line || !line.text) return "";
    if (line.type === "dialogue" || (line.type !== "narration" && line.type !== "place" && line.who)) {
      var c = charInfo(line.who);
      var on = inkOn(c.color);
      var av = c.image
        ? '<span class="dialogue-avatar" style="--c:' + esc(c.color) + ';--on:' + esc(on) + '"><img src="' + esc(c.image) + '" alt="' + esc(c.name) + '"></span>'
        : '<span class="dialogue-avatar" style="--c:' + esc(c.color) + ';--on:' + esc(on) + '" aria-hidden="true"><span class="portrait-initial">' + esc(((c.name || "?").trim().charAt(0) || "?").toUpperCase()) + '</span>' + sparkleSVG("portrait-sparkle") + '</span>';
      return '<div class="dialogue-row">' + av +
        '<div class="dialogue-bubble" style="--c:' + esc(c.color) + ';--on:' + esc(on) + '"><span class="sr-only">' + esc(c.name) + ': </span>' + esc(line.text) + '</div>' +
      '</div>';
    }
    if (line.type === "narration") {
      return '<div class="narration-row"><div class="narration-bar">' + esc(line.text) + '</div></div>';
    }
    if (line.type === "place") {
      return '<div class="place-row"><div class="place-ribbon">' + esc(line.text) + '</div></div>';
    }
    return '<div class="narration-row"><div class="narration-bar">' + esc(line.text) + '</div></div>';
  }

  function renderChapter(cat, entryId, chapterId) {
    if (!validStoryCategory(cat)) return renderNotFound();
    var entry = findEntry(cat, entryId);
    if (!entry) return renderNotFound();
    var s = section(cat);
    var info = entryInfo(cat, entry);
    var chapters = info.chapters;
    var idx = chapters.findIndex(function (ch) { return ch.id === chapterId; });
    if (idx === -1) return renderNotFound();

    var ch = chapters[idx];
    var prev = idx > 0 ? chapters[idx - 1] : null;
    var next = idx < chapters.length - 1 ? chapters[idx + 1] : null;
    var chTitle = ch.title || "Chapter " + (idx + 1);
    var base = '#/story/' + cm(cat) + '/' + cm(entry.id) + '/';

    var lines = (ch.lines || []).map(renderLine).join("");
    var nav =
      (prev
        ? '<a class="prev" href="' + base + cm(prev.id) + '">‹ Previous chapter</a>'
        : '<span class="chapter-nav-item disabled">‹ Previous chapter</span>') +
      (next
        ? '<a class="next" href="' + base + cm(next.id) + '">Next chapter ›</a>'
        : '<span class="chapter-nav-item disabled">Next chapter ›</span>');

    var content =
      '<main class="page">' +
        crumbs([["Home", "#/"], [s.label, '#/story/' + cm(cat)], [info.name, '#/story/' + cm(cat) + '/' + cm(entry.id)], [chTitle]]) +
        '<article class="chapter">' +
          '<div class="chapter-top"><span class="chapter-pill">' + esc(chTitle) + '</span></div>' +
          '<div class="chapter-lines">' + (lines || '<p class="empty-note">This chapter has no text yet.</p>') + '</div>' +
          '<nav class="chapter-nav" aria-label="Chapter navigation">' + nav + '</nav>' +
        '</article>' +
      '</main>';

    renderShell(cat, content, chTitle + " · " + info.name);
  }

  function renderCallsHome() {
    if (!visibleSection("calls")) return renderNotFound();
    var s = section("calls");
    var entries = visibleCallEntries();
    var cards = entries.map(function (e) {
      var c = charInfo(e.id);
      return '<a class="character-card call-char-card" href="#/calls/' + cm(e.id) + '">' +
        portraitHTML(c, "portrait-round") +
        '<span class="char-name">' + esc(c.name) + '</span>' +
        '<span class="char-meta">' + e.calls.length + ' call' + (e.calls.length === 1 ? "" : "s") + '</span>' +
      '</a>';
    }).join("");

    var content =
      '<main class="page">' +
        crumbs([["Home", "#/"], [s.label]]) +
        '<header class="page-head">' +
          '<span class="page-kicker">Index</span>' +
          '<h1>' + esc(s.label) + '</h1>' +
          '<p class="page-desc">' + esc(s.desc || "") + '</p>' +
        '</header>' +
        (cards ? '<div class="card-grid">' + cards + '</div>' : '<p class="empty-note">No calls have been added yet.</p>') +
      '</main>';

    renderShell("calls", content, s.label);
  }

  function renderCallChar(charId) {
    if (!visibleSection("calls")) return renderNotFound();
    var s = section("calls");
    var entry = visibleCallEntries().find(function (e) { return e.id === charId; });
    if (!entry) return renderNotFound();
    var c = charInfo(charId);

    var rows = entry.calls.map(function (call) {
      return '<a class="call-row" href="#/calls/' + cm(charId) + '/' + cm(call.id) + '">' +
        '<span class="call-icon">' + icon("wave") + '</span>' +
        '<span class="call-title">' + esc(call.title || "Call") + '</span>' +
        '<span class="call-cta">' + (call.audio ? "Play →" : "View →") + '</span>' +
      '</a>';
    }).join("");

    var content =
      '<main class="page">' +
        crumbs([["Home", "#/"], [s.label, "#/calls"], [c.name]]) +
        '<header class="page-head entity-head">' +
          portraitHTML(c, "entity-avatar") +
          '<div>' +
            '<span class="page-kicker">' + esc(s.label) + '</span>' +
            '<h1>' + esc(c.name) + '</h1>' +
            '<p class="page-desc">' + entry.calls.length + ' call' + (entry.calls.length === 1 ? "" : "s") + ' translated so far.</p>' +
          '</div>' +
        '</header>' +
        '<div class="call-list">' + rows + '</div>' +
      '</main>';

    renderShell("calls", content, c.name + " · " + s.label);
  }

  function speakerPrefix(line) {
    if (!line.who) return "";
    var sp = charInfo(line.who);
    return '<span class="speaker"><i class="speaker-dot" style="background:' + esc(sp.color) + '"></i>' + esc(sp.name) + '</span>';
  }

  function timedTranscriptHTML(lines, hasAudio) {
    var items = lines.map(function (l) {
      var t = Number(l.t) || 0;
      return '<li class="transcript-line" data-t="' + t + '">' +
        '<span class="t" aria-hidden="true">' + fmtTime(t) + '</span>' +
        '<span class="line-text">' + speakerPrefix(l) + esc(l.text) + '</span>' +
      '</li>';
    }).join("");
    var note = hasAudio
      ? "Lines light up as the audio plays — click a line to jump to that moment."
      : "Timestamps are set for these lines — they will light up once an audio file is added.";
    return '<ol class="transcript-timed' + (hasAudio ? " has-audio" : "") + '">' + items + '</ol>' +
      '<p class="transcript-note">' + note + '</p>';
  }

  function singleTranscriptHTML(lines) {
    return '<div class="transcript-single">' + lines.map(function (l) {
      return '<p>' + speakerPrefix(l) + esc(l.text) + '</p>';
    }).join("") + '</div>';
  }

  function renderCall(charId, callId) {
    if (!visibleSection("calls")) return renderNotFound();
    var s = section("calls");
    var entry = CALLS.filter(function (e) { return e && e.hidden !== true; }).find(function (e) { return e.id === charId; });
    var call = entry && (entry.calls || []).filter(function (c) { return c && c.hidden !== true; }).find(function (c) { return c.id === callId; });
    if (!call) return renderNotFound();

    var c = charInfo(charId);
    var lines = (call.lines || []).filter(function (l) { return l && l.text; });
    var timed = lines.some(function (l) { return typeof l.t === "number"; });
    var transcript = timed ? timedTranscriptHTML(lines, !!call.audio) : singleTranscriptHTML(lines);
    var title = call.title || "Call";

    var content =
      '<main class="page">' +
        crumbs([["Home", "#/"], [s.label, "#/calls"], [c.name, "#/calls/" + cm(charId)], [title]]) +
        '<div class="call-stage">' +
          '<header class="call-entity">' +
            portraitHTML(c, "portrait-round") +
            '<h1>' + esc(c.name) + '</h1>' +
            '<span class="page-kicker">' + esc(title) + '</span>' +
          '</header>' +
          '<section class="player-card" id="player" aria-label="Audio player">' +
            '<button class="player-btn" id="playBtn" type="button" aria-label="Play">' + icon("play") + '</button>' +
            '<button class="player-btn secondary" id="stopBtn" type="button" aria-label="Stop">' + icon("stop") + '</button>' +
            '<div class="player-progress">' +
              '<div class="progress-track" id="progressTrack" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0" tabindex="0"><div class="progress-fill" id="progressFill"></div></div>' +
              '<div class="player-time"><span id="timeCur">0:00</span><span id="timeDur">0:00</span></div>' +
            '</div>' +
            (call.audio ? "" : '<div class="player-note">' + icon("clock") + ' Audio for this call hasn\'t been added yet — the transcript is available below.</div>') +
          '</section>' +
          '<section class="transcript">' +
            '<h2>' + icon("wave") + 'Transcript</h2>' +
            (transcript || '<p class="empty-note">The transcript for this call hasn\'t been added yet.</p>') +
          '</section>' +
        '</div>' +
      '</main>';

    renderShell("calls", content, title + " · " + c.name);
    initPlayer(call);
  }

  function initPlayer(call) {
    var playBtn = document.getElementById("playBtn");
    var stopBtn = document.getElementById("stopBtn");
    var track = document.getElementById("progressTrack");
    var fill = document.getElementById("progressFill");
    var cur = document.getElementById("timeCur");
    var dur = document.getElementById("timeDur");
    var playerCard = document.getElementById("player");
    if (!playBtn || !track || !fill || !cur || !dur) return;

    var lineEls = Array.prototype.slice.call(document.querySelectorAll(".transcript-line"));
    var hasAudio = !!call.audio;
    var audio = null;
    var errored = false;

    function setPlayIcon() {
      var playing = audio && !audio.paused && !audio.ended;
      playBtn.innerHTML = icon(playing ? "pause" : "play");
      playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
    }

    if (!hasAudio) {
      playBtn.disabled = true;
      stopBtn.disabled = true;
      track.style.cursor = "default";
      track.setAttribute("tabindex", "-1");
      track.setAttribute("aria-disabled", "true");
      return;
    }

    audio = new Audio(call.audio);
    audio.preload = "metadata";
    currentAudio = audio;

    function syncLines() {
      if (!lineEls.length || !audio) return;
      var t = audio.currentTime;
      var active = -1;
      lineEls.forEach(function (el, i) {
        if ((parseFloat(el.dataset.t) || 0) <= t + 0.05) active = i;
      });
      lineEls.forEach(function (el, i) {
        el.classList.toggle("active", i === active);
        el.classList.toggle("past", i < active);
      });
    }

    function update() {
      if (!audio) return;
      var d = audio.duration;
      var hasDur = isFinite(d) && d > 0;
      cur.textContent = fmtTime(audio.currentTime);
      dur.textContent = hasDur ? fmtTime(d) : "0:00";
      var pct = hasDur ? Math.min(100, (audio.currentTime / d) * 100) : 0;
      fill.style.width = pct + "%";
      track.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (hasDur) track.setAttribute("aria-valuemax", String(Math.round(d)));
      syncLines();
    }

    playBtn.addEventListener("click", function () {
      if (errored) return;
      if (audio.ended) audio.currentTime = 0;
      if (audio.paused) {
        var p = audio.play();
        if (p && typeof p.catch === "function") p.catch(function () {});
      } else {
        audio.pause();
      }
    });

    stopBtn.addEventListener("click", function () {
      if (errored) return;
      audio.pause();
      audio.currentTime = 0;
      update();
      setPlayIcon();
    });

    audio.addEventListener("play", setPlayIcon);
    audio.addEventListener("pause", setPlayIcon);
    audio.addEventListener("ended", setPlayIcon);
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("loadedmetadata", update);
    audio.addEventListener("durationchange", update);

    audio.addEventListener("error", function () {
      if (errored) return;
      errored = true;
      playBtn.disabled = true;
      stopBtn.disabled = true;
      dur.textContent = "—";
      if (playerCard) {
        var note = document.createElement("div");
        note.className = "player-note";
        note.innerHTML = icon("clock") + " Audio file couldn't be loaded — check the audio path in data/calls.js.";
        playerCard.appendChild(note);
      }
    });

    track.addEventListener("click", function (e) {
      if (errored || !isFinite(audio.duration) || !audio.duration) return;
      var rect = track.getBoundingClientRect();
      var ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      audio.currentTime = ratio * audio.duration;
      update();
    });

    track.addEventListener("keydown", function (e) {
      if (errored || !isFinite(audio.duration) || !audio.duration) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var step = e.key === "ArrowRight" ? 5 : -5;
        audio.currentTime = Math.min(audio.duration, Math.max(0, audio.currentTime + step));
        update();
      }
    });

    lineEls.forEach(function (el) {
      el.addEventListener("click", function () {
        if (errored) return;
        var t = parseFloat(el.dataset.t);
        if (!isFinite(t)) return;
        audio.currentTime = t;
        if (audio.paused) {
          var p = audio.play();
          if (p && typeof p.catch === "function") p.catch(function () {});
        }
        update();
      });
    });

    update();
    setPlayIcon();
  }

  /* ---------------- Snap ShareStar ---------------- */

  function snapArtHTML(snap, owner, cls) {
    if (snap.image) {
      return '<span class="' + cls + '"><img src="' + esc(snap.image) + '" alt="' + esc((snap.title || "Snap") + " image") + '"></span>';
    }
    return '<span class="' + cls + ' art-placeholder" style="--c:' + esc(owner.color) + '" aria-hidden="true">' +
      icon("sparkle") +
      '<span class="art-title">' + esc(snap.title || "Snap") + '</span>' +
      '<span class="art-sub">image placeholder</span>' +
    '</span>';
  }

  function renderShareStar() {
    if (!visibleSection("sharestar")) return renderNotFound();
    var s = section("sharestar");
    var snaps = (SHARESTAR || []).filter(function (x) { return x && x.hidden !== true; });

    var cards = snaps.map(function (snap) {
      var o = charInfo(snap.owner);
      return '<a class="snap-card" href="#/sharestar/' + cm(snap.id) + '">' +
        snapArtHTML(snap, o, "snap-image") +
        '<span class="snap-owner">' + miniAvatar(o) + '<span>Snap by <strong>' + esc(o.name) + '</strong></span></span>' +
        '<span class="snap-title">' + esc(snap.title || "Snap") + '</span>' +
        (snap.caption ? '<p class="snap-caption">' + esc(snap.caption) + '</p>' : "") +
        '<span class="snap-more">View ShareStar post <span aria-hidden="true">→</span></span>' +
      '</a>';
    }).join("");

    var content =
      '<main class="page">' +
        crumbs([["Home", "#/"], [s.label]]) +
        '<header class="page-head">' +
          '<span class="page-kicker">Index</span>' +
          '<h1>' + esc(s.label) + '</h1>' +
          '<p class="page-desc">' + esc(s.desc || "") + '</p>' +
        '</header>' +
        (cards ? '<div class="snap-grid">' + cards + '</div>' : '<p class="empty-note">No Snaps have been added yet.</p>') +
      '</main>';

    renderShell("sharestar", content, s.label);
  }

  function renderSnap(snapId) {
    if (!visibleSection("sharestar")) return renderNotFound();
    var s = section("sharestar");
    var snap = (SHARESTAR || []).find(function (x) { return x && x.id === snapId && x.hidden !== true; });
    if (!snap) return renderNotFound();

    var o = charInfo(snap.owner);
    var post = snap.post || {};
    var postArt = post.image
      ? '<div class="post-image"><img src="' + esc(post.image) + '" alt="ShareStar post image"></div>'
      : '<div class="post-image art-placeholder" style="--c:' + esc(o.color) + '" aria-hidden="true">' + icon("sparkle") +
          '<span class="art-title">Post image</span><span class="art-sub">placeholder</span></div>';

    var replies = (snap.replies || []).filter(function (r) { return r && r.hidden !== true; }).map(function (r) {
      var a = charInfo(r.who);
      return '<article class="reply-card">' +
        avatarHTML(r.who, "avatar avatar-md") +
        '<div class="reply-body">' +
          '<div class="reply-head"><span class="reply-name">' + esc(a.name) + '</span><span class="reply-handle">' + esc(a.handle) + '</span></div>' +
          '<p class="reply-text">' + esc(r.text) + '</p>' +
        '</div>' +
      '</article>';
    }).join("");

    var content =
      '<main class="page">' +
        crumbs([["Home", "#/"], [s.label, "#/sharestar"], [snap.title || "Snap"]]) +
        '<div class="sharestar-stage">' +
          '<div class="sharestar-head">' +
            '<span class="sharestar-logo">' + icon("sparkle") + 'ShareStar</span>' +
            '<span class="snap-owner">' + miniAvatar(o) + '<span>Snap by <strong>' + esc(o.name) + '</strong></span></span>' +
          '</div>' +
          '<div class="snap-meta-card">' +
            '<span class="snap-meta-label">Snap</span>' +
            '<span class="snap-meta-title">' + esc(snap.title || "Snap") + '</span>' +
            (snap.caption ? '<p class="snap-caption">' + esc(snap.caption) + '</p>' : "") +
          '</div>' +
          '<article class="post-card">' +
            '<div class="post-head">' +
              avatarHTML(snap.owner, "avatar avatar-md") +
              '<div><div class="post-name">' + esc(o.name) + '</div><div class="post-handle">' + esc(o.handle) + '</div></div>' +
            '</div>' +
            '<p class="post-text">' + esc(post.text || "") + '</p>' +
            postArt +
          '</article>' +
          '<section class="replies" aria-label="Replies">' +
            '<h2 class="replies-title">Replies</h2>' +
            (replies || '<p class="empty-note">No replies yet.</p>') +
          '</section>' +
          '<div><a class="back-link" href="#/sharestar">← Back to all Snaps</a></div>' +
        '</div>' +
      '</main>';

    renderShell("sharestar", content, (snap.title || "Snap") + " · ShareStar");
  }

  /* ---------------- Not found ---------------- */

  function renderNotFound() {
    var content =
      '<main class="page">' +
        '<div class="not-found">' +
          icon("sparkle") +
          '<h1>Page not found</h1>' +
          '<p>This page doesn\'t exist or hasn\'t been added yet.</p>' +
          '<a class="button-link" href="#/">Back to home</a>' +
        '</div>' +
      '</main>';
    renderShell("", content, "Not found");
  }

  /* ---------------- Router ---------------- */

  function parseHash() {
    var h = location.hash.replace(/^#\/?/, "");
    var qi = h.indexOf("?");
    if (qi !== -1) h = h.slice(0, qi);
    return h.split("/").filter(Boolean).map(function (part) {
      try { return decodeURIComponent(part); } catch (e) { return part; }
    });
  }

  function route() {
    if (currentAudio) {
      try { currentAudio.pause(); } catch (e) {}
      currentAudio = null;
    }

    var parts = parseHash();
    if (parts.length === 0) return renderHome();

    if (parts[0] === "story" && parts.length >= 2) {
      var cat = parts[1];
      if (parts.length === 2) return renderCategory(cat);
      if (parts.length === 3) return renderToc(cat, parts[2]);
      if (parts.length === 4) return renderChapter(cat, parts[2], parts[3]);
    }

    if (parts[0] === "calls") {
      if (parts.length === 1) return renderCallsHome();
      if (parts.length === 2) return renderCallChar(parts[1]);
      if (parts.length === 3) return renderCall(parts[1], parts[2]);
    }

    if (parts[0] === "sharestar") {
      if (parts.length === 1) return renderShareStar();
      if (parts.length === 2) return renderSnap(parts[1]);
    }

    renderNotFound();
  }

  window.addEventListener("hashchange", route);
  route();
})();
