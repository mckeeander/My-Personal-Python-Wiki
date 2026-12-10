/* py.wiki — loads data/entries.json (made by tools/build.py) and draws the pages.
   Routes use the URL hash:  #/            home
                             #/builtins    a section
                             #/builtins/zip  one entry                         */
"use strict";

const REPO = "mckeeander/My-Personal-Python-Wiki";
// Left to right in progress bars and legends: written (draft), then reviewed, then mastered.
const STATUSES = ["draft", "reviewed", "mastered"];

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let DATA = null;
const byId = new Map();
const bySection = new Map();
let SEARCH = [];  // entries plus ### type.method() anchors, all searchable

/* ------------------------------------------------------------ start */
async function start() {
  try {
    const res = await fetch("data/entries.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    DATA = await res.json();
  } catch (err) {
    $("#main").innerHTML = `<div class="page"><h1>Couldn't load the entries</h1>
      <p class="lead">data/entries.json didn't load (${esc(err.message)}). If you opened index.html straight from disk,
      run <code>python3 -m http.server</code> in the project folder and open <code>http://localhost:8000</code> instead.</p></div>`;
    return;
  }
  for (const s of DATA.sections) bySection.set(s.id, []);
  for (const e of DATA.entries) {
    byId.set(e.id, e);
    bySection.get(e.section).push(e);
    SEARCH.push({ title: e.title, aliases: e.aliases, summary: e.summary, html: e.html, href: `#/${e.id}`, label: e.section });
    for (const a of e.anchors || []) {
      const bare = a.title.split(".").pop();  // "str.split()" is also found by "split"
      SEARCH.push({ title: a.title, aliases: [bare], summary: a.summary, html: "", href: `#/${e.id}/${a.anchor}`, label: e.section === "stdlib" ? `${e.title} module` : `${e.title} method` });
    }
  }
  // Each feature starts on its own: if one fails, the pages still show.
  for (const setup of [drawFooter, setupSearch, setupHovercards, setupMisc, setupRunner, () => Review.setup()]) {
    try { setup(); } catch (err) { console.error(err); }
  }
  window.addEventListener("hashchange", route);
  route();
  checkForUpdate();
}

// Browsers may keep this script and the stylesheet for up to 10 minutes after an update. tools/build.py
// puts a fingerprint of each in index.html (app.js?v=...), so ask for a fresh index.html and compare:
// if it names a newer script than the one running, reload once to get the new version.
async function checkForUpdate() {
  try {
    const mine = document.querySelector('script[src*="js/app.js"]')?.src.match(/v=(\w+)/)?.[1];
    const page = await (await fetch("index.html", { cache: "no-cache" })).text();
    const latest = page.match(/js\/app\.js\?v=(\w+)/)?.[1];
    if (!mine || !latest || mine === latest) return;
    if (sessionStorage.getItem("pywiki-reloaded-for") === latest) return;   // already tried: don't loop
    sessionStorage.setItem("pywiki-reloaded-for", latest);
    location.replace(location.pathname + "?v=" + Date.now() + location.hash);
  } catch { /* offline, or opened from disk: keep what we have */ }
}

/* ------------------------------------------------------------ helpers */
function counts(entries) {
  const c = { total: entries.length, draft: 0, reviewed: 0, mastered: 0 };
  for (const e of entries) c[e.status]++;
  return c;
}

// A progress bar. With ticks, it's divided into one cell per planned entry, so you can
// count entries along the line. Each coloured part draws its own notches (--k = its entry
// count), so a notch never lands right on the line where one colour meets the next.
// Past ~100 cells the notches would be closer together than they are wide (a hatch, not
// ticks), so those bars ("dense") keep the look but drop the notches.
function progressBar(c, target, ticks = false) {
  const of = Math.max(target, c.total, 1);
  return `<div class="bar${ticks ? " ticks" : ""}${ticks && of > 100 ? " dense" : ""}" style="--n:${of}" title="${c.draft} written, ${c.reviewed} reviewed, ${c.mastered} mastered, of ${target}">` +
    STATUSES.map((s) => `<span class="b-${s}" style="width:${(c[s] / of) * 100}%;--k:${c[s]}"></span>`).join("") +
    (ticks ? `<span class="b-empty" style="--k:${of - c.total}"></span>` : "") + `</div>`;
}

// Titles that are code (print(), str.join(), KeyError, for) stay monospace; word titles use the text font.
const CODE_SECTIONS = new Set(["keywords", "builtins", "types", "structures", "errors", "stdlib"]);
const titleIsCode = (e) => CODE_SECTIONS.has(e.section) || /[().]/.test(e.title);
const pill = (status) => `<span class="pill ${status}">${status}</span>`;
const crumbs = (...parts) => `<div class="crumbs">${parts.join('<span class="slash">/</span>')}</div>`;

function render(html, title) {
  const main = $("#main");
  main.innerHTML = `<div class="page">${html}</div>`;
  document.title = title ? `${title} · py.wiki` : "py.wiki";
  window.scrollTo(0, 0);
  hideHovercard();
  Review.afterRender();
}

// Site footer: how the examples are checked, where the full reference lives, and when the data was built.
function drawFooter() {
  const built = DATA.built ? new Date(DATA.built + "T12:00:00Z").toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "";
  $("#siteFoot").innerHTML = `Examples are run on Python 3.13.<span class="sep">·</span>` +
    `Full reference: <a href="https://docs.python.org/3.13/" target="_blank" rel="noopener">the official Python docs ↗</a>` +
    (built ? `<span class="sep">·</span>Last built ${esc(built)}` : "") +
    `<span class="notes-link" hidden><span class="sep">·</span><a href="#/notes">Your review notes</a></span>`;
}

/* ------------------------------------------------------------ router */
function route() {
  const parts = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/").filter(Boolean);
  const [section, slug, anchor] = parts;
  if (!section) drawHome();
  else if (section === "notes") drawNotes();
  else if (section === "progress") drawProgress();
  else if (section === "cards") drawCards(parts.slice(1, 3).join("/"));
  else if (!slug && section === "glossary") drawGlossary();
  else if (!slug && bySection.has(section)) drawSection(section);
  else if (slug && byId.has(`${section}/${slug}`)) {
    drawEntry(byId.get(`${section}/${slug}`));
    const target = anchor && document.getElementById(anchor);
    if (target) {
      target.scrollIntoView();
      target.classList.add("flash");
      setTimeout(() => target.classList.remove("flash"), 1600);
    }
  }
  else drawNotFound(parts.join("/"));
  reopenSearch();   // came Back to a page you'd searched from: show that search again
}

/* ------------------------------------------------------------ home */
function drawHome() {
  const all = counts(DATA.entries);
  const target = DATA.sections.reduce((sum, s) => sum + s.target, 0);
  const cards = DATA.sections.map((s) => {
    const c = counts(bySection.get(s.id));
    return `<a class="card panel" href="#/${s.id}">
      <div class="c-top"><span class="c-glyph">${esc(s.glyph)}</span><span class="c-title">${esc(s.title)}</span></div>
      <div class="c-blurb">${esc(s.blurb)}</div>
      ${progressBar(c, s.target, true)}
    </a>`;
  }).join("");
  const wanted = (DATA.wanted || []).slice(0, 40).map((w) =>
    `<span class="chip missing" title="linked from ${esc(w.from.join(", "))}">${esc(w.ref)}${w.from.length > 1 ? ` ×${w.from.length}` : ""}</span>`).join("");

  render(`
    <section class="hero">
      <div class="totals">
        <div><b>${all.total}</b><span>written</span></div>
        <div><b>${all.reviewed}</b><span>reviewed</span></div>
        <div><b>${all.mastered}</b><span>mastered</span></div>
      </div>
      ${progressBar(all, target)}
      <div class="legend"><span><i style="background:rgba(251,191,36,.7)"></i>written</span><span><i style="background:var(--accent2)"></i>reviewed</span><span><i style="background:var(--good)"></i>mastered</span></div>
    </section>
    <a class="next-up" href="#/progress">What to review next <span aria-hidden="true">→</span></a>
    <div class="section-head"><h2>Chapters</h2><span class="kbd-hint">press <kbd>/</kbd> to search</span></div>
    <div class="cards">${cards}</div>
    ${wanted ? `<div class="section-head"><h2>Wanted</h2><span>linked from entries, not written yet</span></div>
    <div class="wanted">${wanted}</div>` : ""}
  `);
}

/* ------------------------------------------------------------ progress */
// What to review next, and where each chapter stands. "Up next" is the first page still in draft in
// each chapter, in the chapter's own reading order (the glossary goes A to Z). Chapters you've
// started come first, so the list leads with where you left off.
function chapterProgress() {
  const done = (e) => e.status !== "draft";
  return DATA.sections.map((s) => {
    let list = bySection.get(s.id);
    if (s.id === "glossary") list = [...list].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
    if (s.id === "keywords") list = [...list].sort((a, b) => /^\w/.test(b.title) - /^\w/.test(a.title) || /^_/.test(a.title) - /^_/.test(b.title));
    if (s.id === "errors") list = treeOrder(list);   // parents before children: BaseException, Exception, ...
    return { s, list, c: counts(list), next: list.find((e) => !done(e)) };
  });
}
const started = (ch) => ch.c.reviewed + ch.c.mastered > 0;
// The next draft in each chapter, chapters you've started first: [{ s, e, c }, ...]
function reviewQueue() {
  const chapters = chapterProgress();
  return [...chapters.filter(started), ...chapters.filter((ch) => !started(ch))]
    .filter((ch) => ch.next).map((ch) => ({ s: ch.s, e: ch.next, c: ch.c }));
}

function drawProgress() {
  const all = counts(DATA.entries);
  const chapters = chapterProgress();
  const upNext = reviewQueue().map(({ s, c, e: next }) => `
    <a class="entry-row panel up-next${started({ c }) ? " started" : ""}" href="#/${next.id}">
      <span class="e-main"><span class="e-chapter">${esc(s.title)}${started({ c }) ? ` · ${c.reviewed + c.mastered} of ${c.total} reviewed` : ""}</span>
        <span class="e-title">${esc(next.title)}</span><span class="e-summary">${esc(next.summary)}</span></span>
      <span class="e-go" aria-hidden="true">→</span>
    </a>`).join("");
  const rows = chapters.map(({ s, c }) => {
    const pct = c.total ? Math.round(((c.reviewed + c.mastered) / c.total) * 100) : 0;
    return `<a class="prog-row" href="#/${s.id}">
      <span class="p-name">${esc(s.title)}</span>
      <span class="p-bar">${progressBar(c, c.total)}</span>
      <span class="p-num"><b>${c.reviewed + c.mastered}</b>/${c.total}</span>
      <span class="p-pct">${pct}%</span>
    </a>`;
  }).join("");
  const chipsFor = (status) => DATA.entries.filter((e) => e.status === status)
    .map((e) => `<a class="chip" href="#/${e.id}">${esc(e.title)}</a>`).join("");
  const reviewed = chipsFor("reviewed"), mastered = chipsFor("mastered");
  render(`
    ${crumbs(`<a href="#/">home</a>`, "progress")}
    <h1>Progress</h1>
    <p class="lead">${all.reviewed + all.mastered} of ${all.total} pages reviewed, ${all.mastered} mastered.</p>
    <div class="section-head"><h2>Up next</h2><a class="btn cards-start" href="#/cards">▤ review as cards</a></div>
    <div class="entry-list">${upNext || `<div class="empty-state panel">Everything's reviewed. Time to master some.</div>`}</div>
    <div class="section-head"><h2>By chapter</h2><span>reviewed or mastered, of written</span></div>
    <div class="prog-table panel">${rows}</div>
    <div class="section-head"><h2>Reviewed</h2><span>${all.reviewed}</span></div>
    ${reviewed ? `<div class="chips">${reviewed}</div>` : `<p class="muted-note">None yet.</p>`}
    <div class="section-head"><h2>Mastered</h2><span>${all.mastered}</span></div>
    ${mastered ? `<div class="chips">${mastered}</div>` : `<p class="muted-note">None yet. Mark a page mastered once you could write it from memory.</p>`}
  `, "Progress");
}

// Error entries in family-tree order: each class, then its children, depth first.
function treeOrder(entries) {
  const { kids } = errorFamily(entries);
  const out = [];
  const walk = (name) => (kids.get(name) || []).forEach((e) => { out.push(e); walk(e.title); });
  walk("");
  return out;
}

/* ------------------------------------------------------------ section */
function drawSection(id) {
  const s = DATA.sections.find((x) => x.id === id);
  const entries = bySection.get(id);
  const c = counts(entries);
  const rows = entries.map((e) => `
    <a class="entry-row panel" href="#/${e.id}">
      <span class="e-main"><span class="e-title">${esc(e.title)}</span><span class="e-summary">${esc(e.summary)}</span></span>
      ${pill(e.status)}
    </a>`).join("");
  render(`
    ${crumbs(`<a href="#/">home</a>`, esc(s.id))}
    <h1>${esc(s.title)}</h1>
    <p class="lead">${esc(s.blurb)}</p>
    ${progressBar(c, s.target, true)}
    <p class="crumbs" style="margin-top:8px">${c.total} written · ${c.reviewed} reviewed · ${c.mastered} mastered</p>
    ${id === "errors" && entries.length ? errorTree(entries) : `<div class="entry-list" style="margin-top:18px">${rows || emptyState(id)}</div>`}
  `, s.title);
}

/* ------------------------------------------------------------ error family tree */
// Each error entry names its parent class in `parent:`; this draws the whole tree.
function errorFamily(entries) {
  const byTitle = new Map(entries.map((e) => [e.title, e]));
  const kids = new Map();
  for (const e of entries) {
    const p = byTitle.has(e.parent) ? e.parent : "";
    if (!kids.has(p)) kids.set(p, []);
    kids.get(p).push(e);
  }
  for (const list of kids.values()) list.sort((a, b) => a.title.localeCompare(b.title));
  return { byTitle, kids };
}

function errorTree(entries) {
  const { kids } = errorFamily(entries);
  const node = (e) => {
    const children = kids.get(e.title) || [];
    const label = `<a href="#/${e.id}" title="${esc(e.summary)}"><code>${esc(e.title)}</code></a>
      ${e.status !== "draft" ? pill(e.status) : ""}<span class="t-sum">${esc(e.summary)}</span>`;
    if (!children.length) return `<li class="leaf">${label}</li>`;
    return `<li><details open><summary>${label}<span class="t-count">${children.length}</span></summary>
      <ul>${children.map(node).join("")}</ul></details></li>`;
  };
  return `<div class="tree-tools">
      <button type="button" class="btn" data-tree="open">expand all</button>
      <button type="button" class="btn" data-tree="close">collapse all</button>
      <span>Catching a class also catches everything below it.</span>
    </div>
    <ul class="tree panel">${(kids.get("") || []).map(node).join("")}</ul>`;
}

function errorLineage(e) {
  const { byTitle, kids } = errorFamily(bySection.get("errors"));
  const chain = [];
  for (let cur = e; cur; cur = byTitle.get(cur.parent)) {
    chain.unshift(cur);
    if (chain.length > 12) break;
  }
  const path = chain.map((x) => x === e ? `<b>${esc(x.title)}</b>` : `<a href="#/${x.id}">${esc(x.title)}</a>`).join(` <span class="arrow">›</span> `);
  const children = (kids.get(e.title) || []).map((k) => `<a class="chip" href="#/${k.id}">${esc(k.title)}</a>`).join("");
  return `<div class="lineage panel"><div><span class="label">family</span>${path}</div>
    ${children ? `<div><span class="label">subclasses</span><span class="chips">${children}</span></div>` : ""}</div>`;
}

function emptyState(id) {
  return `<div class="empty-state panel">Nothing here yet.<br>Add a file like <code>content/${esc(id)}/name.md</code> to start this section.</div>`;
}

/* ------------------------------------------------------------ glossary */
function drawGlossary() {
  const s = DATA.sections.find((x) => x.id === "glossary");
  const entries = [...bySection.get("glossary")].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
  const groups = new Map();
  for (const e of entries) {
    const letter = /[a-z]/i.test(e.title[0]) ? e.title[0].toUpperCase() : "#";
    if (!groups.has(letter)) groups.set(letter, []);
    groups.get(letter).push(e);
  }
  const az = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l) =>
    groups.has(l) ? `<a href="#/glossary" data-jump="L-${l}">${l}</a>` : `<span>${l}</span>`).join("");
  const body = [...groups].map(([letter, list]) => `
    <div class="letter" id="L-${letter}">${letter}</div>
    ${list.map((e) => `<div class="gloss-row"><a href="#/${e.id}">${esc(e.title)}</a> ${e.status !== "draft" ? pill(e.status) : ""}
      <p>${esc(e.summary)}</p></div>`).join("")}`).join("");
  render(`
    ${crumbs(`<a href="#/">home</a>`, "glossary")}
    <h1>${esc(s.title)}</h1>
    <div class="az">${az}</div>
    ${body || emptyState("glossary")}
  `, "Glossary");
}

/* ------------------------------------------------------------ entry */
function drawEntry(e) {
  const s = DATA.sections.find((x) => x.id === e.section);
  const list = bySection.get(e.section);
  const i = list.indexOf(e);
  const prev = list[i - 1], next = list[i + 1];

  render(`
    <div class="crumb-row">${crumbs(`<a href="#/">home</a>`, `<a href="#/${s.id}">${esc(s.id)}</a>`, esc(e.slug))}
      <span class="crumb-tools"><a class="btn cards-btn" href="#/cards/${e.id}">▤ cards</a>
      <button class="btn review-btn" type="button" aria-pressed="false">✎ review<span class="review-count"></span></button></span></div>
    <header class="entry-head">
      <h1>${titleIsCode(e) ? `<code>${esc(e.title)}</code>` : esc(e.title)} ${pill(e.status)} ${e.since ? `<span class="pill since">Python ${esc(e.since)}+</span>` : ""}</h1>
      ${e.signature_html ? `<div class="signature"><code>${e.signature_html}</code></div>` : ""}
      <p class="lead">${esc(e.summary)}</p>
    </header>
    ${e.section === "errors" ? errorLineage(e) : ""}
    ${(e.anchors || []).length >= 4 ? `<nav class="jump panel" aria-label="Methods on this page">
      <h2>${e.section === "stdlib" ? "In this module" : "Methods on this page"} <span>${e.anchors.length}</span></h2>
      <div class="chips">${e.anchors.map((a) => `<a class="chip" href="#/${e.id}/${a.anchor}" title="${esc(a.summary)}">${esc(a.title.split(".").pop())}</a>`).join("")}</div>
    </nav>` : ""}
    <article class="prose">${e.html}</article>
    <nav class="pager">
      ${prev ? `<a class="panel prev" href="#/${prev.id}"><small>← previous</small>${esc(prev.title)}</a>` : ""}
      ${next ? `<a class="panel next" href="#/${next.id}"><small>next →</small>${esc(next.title)}</a>` : ""}
    </nav>
    <footer class="entry-foot">
      <span>${esc(e.file)}</span>
      <a href="https://github.com/${REPO}/edit/main/${encodeURI(e.file)}" target="_blank" rel="noopener">edit on GitHub ↗</a>
    </footer>
  `, e.title);
}

function drawNotFound(path) {
  render(`
    <h1>NameError</h1>
    <div class="output"><div class="code-head"><span>output</span></div><pre>Traceback (most recent call last):
  File "py.wiki", line 1, in &lt;module&gt;
NameError: name '${esc(path)}' is not defined</pre></div>
    <p class="lead">There's no page here (yet). <a href="#/">Back to home</a>, or search for it.</p>
  `, "Not found");
}

/* ------------------------------------------------------------ search */
// Edit distance between two strings: how many single-letter changes (add, remove,
// replace, or swap two neighbours) turn one into the other. "xonditionals" -> 1.
function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

// Fuzzy fallback for typos: compares the query with each name (and each word of it),
// and with the start of each name, so half-typed typos like "xondit" still match.
function fuzzyScore(names, q) {
  if (q.length < 3) return 0;
  const allowed = q.length <= 4 ? 1 : q.length <= 8 ? 2 : 3;
  let best = Infinity;
  for (const name of names) {
    for (const word of new Set([name, ...name.split(/[\s._]+/)])) {
      if (!word) continue;
      best = Math.min(best, editDistance(q, word));
      if (word.length > q.length) best = Math.min(best, editDistance(q, word.slice(0, q.length)) + 0.5);
    }
  }
  return best <= allowed ? 25 - best * 5 : 0;
}

function score(e, q) {
  const t = e.title.toLowerCase().replace(/\(\)$/, "");
  const aliases = e.aliases.map((a) => a.toLowerCase().replace(/\(\)$/, ""));
  if (t === q) return 100;
  if (t.startsWith(q)) return 80 - t.length / 100;
  if (aliases.some((a) => a === q)) return 70;
  if (t.includes(q)) return 60;
  if (aliases.some((a) => a.startsWith(q))) return 55;
  if (aliases.some((a) => a.includes(q))) return 50;
  if (e.summary.toLowerCase().includes(q)) return 30;
  const fuzzy = fuzzyScore([t, ...aliases], q);
  if (fuzzy) return fuzzy;
  if (e.html.toLowerCase().includes(q)) return 10;
  return 0;
}

// Search opens a full-width panel over a darkened page, so results get the whole width for their text.
// Picking a result remembers the search in the browser history, so going back (or swiping back)
// reopens it with the same words still typed.
let reopenSearch = () => {};

function setupSearch() {
  // A phone can keep an older copy of index.html for a while after an update. Add any search
  // pieces that copy lacks, so this script still works with it.
  if (!$("#searchPanel")) $("#results")?.remove();   // the old copy had the results list inside the box
  if (!$(".search-clear")) $(".search").insertAdjacentHTML("beforeend", `<button class="search-clear" type="button" aria-label="Clear search" hidden><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M7 7l10 10M17 7 7 17"/></svg></button>`);
  if (!$(".search-cancel")) $(".search").insertAdjacentHTML("afterend", `<button class="search-cancel" type="button">Cancel</button>`);
  if (!$("#searchPanel")) $(".topbar").insertAdjacentHTML("afterend", `<div class="search-panel" id="searchPanel" hidden><ul id="results" class="results" role="listbox"></ul></div>`);
  const input = $("#search"), list = $("#results"), panel = $("#searchPanel");
  const box = $(".search"), clearBtn = $(".search-clear"), cancelBtn = $(".search-cancel");
  let hits = [], active = 0;

  // iPhones scroll the page when a text box takes focus, even one in a sticky bar that's already in
  // view, so the page jumped up each time you tapped search. Focus it ourselves without scrolling.
  let moved = false;
  input.addEventListener("touchstart", () => { moved = false; }, { passive: true });
  input.addEventListener("touchmove", () => { moved = true; }, { passive: true });
  input.addEventListener("touchend", (ev) => {
    if (moved || document.activeElement === input) return;  // a swipe, or already typing (taps move the caret)
    ev.preventDefault();
    input.focus({ preventScroll: true });
  });

  const isOpen = () => document.body.classList.contains("searching");
  const logo = $(".logo");
  panel.hidden = false;   // shown and hidden by the "searching" class, so it can fade
  let tidy = null;
  function open() {
    if (isOpen()) return;
    // The logo and Cancel fold by animating max-width, so give them their real widths to animate to.
    clearTimeout(tidy);
    logo.style.setProperty("--logo-w", `${logo.scrollWidth}px`);
    cancelBtn.style.setProperty("--cancel-w", `${cancelBtn.scrollWidth}px`);
    document.body.classList.add("searching");
    show();
  }
  function shut() {
    document.body.classList.remove("searching");
    input.value = "";
    input.blur();
    show();
    // Once folded back out, drop the measured width, so a later font or screen-size change can't clip the logo.
    tidy = setTimeout(() => { if (!isOpen()) logo.style.removeProperty("--logo-w"); }, 500);
  }
  // Close the panel and empty the box. The page underneath stays as it was.
  function close() {
    shut();
    if (history.state?.search != null) history.replaceState(null, "", location.href);
  }
  // Go to a result. First note the search on the current history entry, so Back can reopen it.
  function go(href) {
    if (href === location.hash) { close(); return; }
    history.replaceState({ search: input.value }, "", location.href);
    shut();
    location.hash = href;
  }
  reopenSearch = () => {
    const q = history.state?.search;
    if (q == null) return;
    input.value = q;
    open();
    show();
    input.focus({ preventScroll: true });
  };

  function show() {
    const typed = input.value.length > 0;
    clearBtn.hidden = !typed;
    box.classList.toggle("has-text", typed);
    const q = input.value.trim().toLowerCase().replace(/\(\)$/, "");
    if (!q) {
      hits = [];
      list.innerHTML = "";
      return;
    }
    let scored = SEARCH.map((e) => [score(e, q), e]).filter(([s]) => s > 0);
    // Typo matches (scores 5-25) only help when nothing matches the name itself.
    if (scored.some(([s]) => s >= 50)) scored = scored.filter(([s]) => s >= 30 || s === 10);
    hits = scored.sort((a, b) => b[0] - a[0]).slice(0, 12).map(([, e]) => e);
    active = 0;
    list.innerHTML = hits.length
      ? hits.map((e, n) => `<li class="${n === 0 ? "active" : ""}" role="option"><a href="${e.href}">
          <span class="r-section">${esc(e.label)}</span><span class="r-title">${esc(e.title)}</span>
          <span class="r-summary">${esc(e.summary)}</span></a></li>`).join("")
      : `<li class="empty">No match for "${esc(input.value)}" yet. Maybe it's a page to write?</li>`;
  }
  function move(by) {
    if (!hits.length) return;
    active = (active + by + hits.length) % hits.length;
    [...list.children].forEach((li, n) => li.classList.toggle("active", n === active));
    list.children[active].scrollIntoView({ block: "nearest" });
  }

  input.addEventListener("input", show);
  input.addEventListener("focus", open);
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowDown") { ev.preventDefault(); move(1); }
    else if (ev.key === "ArrowUp") { ev.preventDefault(); move(-1); }
    else if (ev.key === "Enter" && hits[active]) go(hits[active].href);
    else if (ev.key === "Escape") close();
  });
  // The x empties the box but keeps you searching. pointerdown is cancelled so the box keeps focus
  // (and the phone keyboard stays up).
  clearBtn.addEventListener("pointerdown", (ev) => ev.preventDefault());
  clearBtn.addEventListener("click", () => { input.value = ""; show(); input.focus({ preventScroll: true }); });
  cancelBtn.addEventListener("click", close);
  panel.addEventListener("click", (ev) => {
    const a = ev.target.closest("a");
    if (a) { ev.preventDefault(); go(a.getAttribute("href")); }
    else if (!ev.target.closest("li")) close();   // a tap on the dark area below the results
  });
  document.addEventListener("keydown", (ev) => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if (!typing && (ev.key === "/" || (ev.key === "k" && (ev.ctrlKey || ev.metaKey)))) {
      ev.preventDefault();
      input.focus();
    } else if (ev.key === "Escape" && isOpen()) close();
  });
  show();
}

/* ------------------------------------------------------------ glossary hover cards */
// Mouse: hovering a link shows its card; clicking goes to the page.
// Touch: the first tap shows the card (with an "open page" button); tapping the
// same link again, or the button, goes to the page; tapping elsewhere closes it.
let hoverTimer = null;
let cardLink = null;      // the link the card is currently showing
let lastPointer = "mouse";

function cardInfo(link) {
  const id = link.dataset.id || link.getAttribute("href").slice(2);
  const e = byId.get(id);
  if (!e) return null;
  const a = link.dataset.anchor && (e.anchors || []).find((x) => x.anchor === link.dataset.anchor);
  const section = DATA.sections.find((s) => s.id === e.section);
  return { ...(a || e), sectionTitle: section ? section.title : e.section };
}

function showHovercard(link, withButton) {
  const info = cardInfo(link);
  if (!info) return false;
  const card = $("#hovercard");
  const button = withButton
    ? `<a class="hc-go" href="${esc(link.getAttribute("href"))}">${esc(info.sectionTitle)}<span>open page →</span></a>` : "";
  card.innerHTML = `<b>${esc(info.title)}</b>${esc(info.summary)}${button}`;
  card.classList.toggle("tappable", withButton);
  card.hidden = false;
  cardLink = link;
  const r = link.getBoundingClientRect();
  const w = card.offsetWidth, h = card.offsetHeight;
  const left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8);
  const top = r.bottom + h + 12 > window.innerHeight ? r.top - h - 8 : r.bottom + 8;
  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
  return true;
}

function setupHovercards() {
  document.addEventListener("pointerdown", (ev) => { lastPointer = ev.pointerType; }, true);

  document.addEventListener("mouseover", (ev) => {
    if (lastPointer !== "mouse") return;
    const link = ev.target.closest("a.gl, a.ref");
    if (!link) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => showHovercard(link, false), 120);
  });
  document.addEventListener("mouseout", (ev) => {
    if (lastPointer === "mouse" && ev.target.closest("a.gl, a.ref")) hideHovercard();
  });

  document.addEventListener("click", (ev) => {
    if (ev.target.closest("#hovercard")) return;          // the "open page" button navigates itself
    const link = ev.target.closest("a.gl, a.ref");
    if (link && lastPointer !== "mouse" && link !== cardLink) {
      if (showHovercard(link, true)) { ev.preventDefault(); return; }
    }
    hideHovercard();                                       // second tap on the same link, or a tap elsewhere
  });
  window.addEventListener("scroll", () => { if (cardLink && lastPointer !== "mouse") hideHovercard(); }, { passive: true });
}
function hideHovercard() { clearTimeout(hoverTimer); $("#hovercard").hidden = true; cardLink = null; }

/* ------------------------------------------------------------ copy, refresh, A–Z */
function setupMisc() {
  // iOS Safari only shows :active (pressed) styles when the page listens for touches.
  document.addEventListener("touchstart", () => {}, { passive: true });
  document.addEventListener("click", async (ev) => {
    const copy = ev.target.closest(".copy");
    if (copy) {
      const block = copy.closest(".code");
      const code = block.querySelector(".code-edit")?.value ?? block.querySelector("code").innerText;
      try { await navigator.clipboard.writeText(code); copy.textContent = "copied"; }
      catch { copy.textContent = "failed"; }
      copy.classList.add("done");
      setTimeout(() => { copy.textContent = "copy"; copy.classList.remove("done"); }, 1400);
      return;
    }
    const treeBtn = ev.target.closest("[data-tree]");
    if (treeBtn) {
      for (const d of document.querySelectorAll(".tree details")) d.open = treeBtn.dataset.tree === "open";
      return;
    }
    const jump = ev.target.closest("[data-jump]");
    if (jump) {
      ev.preventDefault();
      document.getElementById(jump.dataset.jump)?.scrollIntoView({ behavior: "smooth" });
    }
  });
  // Reload with a fresh ?v= so the browser can't serve a stale copy, staying on the same page.
  $("#refreshBtn").addEventListener("click", () => {
    $("#refreshBtn").classList.add("spin");
    setTimeout(() => location.replace(location.pathname + "?v=" + Date.now() + location.hash), 250);
  });
}

/* ------------------------------------------------------------ run and edit examples in the browser */
// Python runs in js/runner-worker.js (Pyodide). It's downloaded the first time you press run.
const Runner = {
  worker: null, ready: null, isReady: false, current: null, queue: Promise.resolve(), nextId: 0,

  start() {
    this.isReady = false;
    this.worker = new Worker("js/runner-worker.js");
    this.ready = new Promise((resolve, reject) => {
      this.worker.onmessage = ({ data }) => {
        if (data.type === "ready") { this.isReady = true; resolve(); }
        else if (data.type === "failed") reject(new Error(data.message));
        else if (data.type === "result" && this.current?.id === data.id) this.finish(data);
      };
      this.worker.onerror = (ev) => { ev.preventDefault(); reject(new Error(ev.message || "the Python download failed")); };
    });
  },

  finish(result) {
    const job = this.current;
    this.current = null;
    clearTimeout(job.timer);
    job.resolve(result);
  },

  // Throw the worker away (the only way to halt an endless loop); the next run starts a new one.
  stop(stopped) {
    if (this.current) this.finish({ stopped });
    this.worker?.terminate();
    this.worker = null;
  },

  // One run at a time: a second press waits for the first to finish.
  run(code) {
    const job = this.queue.then(() => this.runNow(code));
    this.queue = job.catch(() => {});
    return job;
  },

  async runNow(code) {
    if (!this.worker) this.start();
    try { await this.ready; }
    catch (err) { this.stop(); return { loadError: err.message }; }
    return new Promise((resolve) => {
      const id = ++this.nextId;
      this.current = { id, resolve, timer: setTimeout(() => this.stop("timeout"), 15000) };
      this.worker.postMessage({ id, code });
    });
  },
};

// The parts of a traceback worth showing: the lines about your code, not Pyodide's own.
function errorLines(err) {
  const lines = err.message.trimEnd().split("\n");
  if (err.type === "SystemExit") {   // sys.exit("message") prints the message; sys.exit() / sys.exit(0) print nothing
    const msg = lines.at(-1).replace(/^SystemExit:?\s*/, "");
    return msg && !/^-?\d+$/.test(msg) ? [msg] : [];
  }
  if (/stack switch|JavaScript frames found/.test(err.message)) {   // see js/runner-worker.js
    return ["In the browser, asyncio.run() only works at the top level of an example, not inside a function.",
            "Move it to the top level, or run this on your computer."];
  }
  const at = lines.findIndex((l) => l.includes('File "<exec>"'));
  return at >= 0 ? ["Traceback (most recent call last):", ...lines.slice(at)] : [lines.at(-1)];
}

// The same comparison tools/check_examples.py makes: skip traceback lines, "..." matches anything.
function comparable(text) {
  const keep = text.split("\n").filter((l) => !/^(Traceback \(most recent call last\)| |\t)/.test(l)).map((l) => l.trimEnd());
  while (keep.length && !keep.at(-1)) keep.pop();
  return keep;
}
function sameOutput(expected, actual) {
  // Error numbers like [Errno 2] differ between operating systems (the browser's Python says 44), so ignore them.
  const errno = (t) => t.replace(/\[Errno \d+\]/g, "[Errno N]");
  const want = comparable(errno(expected)), got = comparable(errno(actual));
  return want.length === got.length && want.every((w, i) =>
    new RegExp("^" + w.split("...").map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$", "s").test(got[i]));
}

function runPanel(block) {
  const expected = block.nextElementSibling?.classList.contains("output") ? block.nextElementSibling : null;
  const after = expected || block;
  let panel = after.nextElementSibling;
  if (!panel?.classList.contains("run-out")) {
    panel = document.createElement("div");
    panel.className = "run-out";
    panel.innerHTML = `<div class="code-head"><span>your run</span><span class="run-status"></span>
      <button class="btn run-close" type="button" aria-label="Close your run">close</button></div><pre></pre>`;
    after.after(panel);
  }
  return { panel, expected };
}

function setStatus(panel, text, kind = "") {
  const el = panel.querySelector(".run-status");
  el.textContent = text;
  el.className = "run-status" + (kind ? " " + kind : "");
}

async function runBlock(block) {
  const btn = block.querySelector(".run-btn");
  if (btn.classList.contains("running")) { Runner.stop("stopped"); return; }
  const code = block.querySelector(".code-edit")?.value ?? block.querySelector("code").innerText;
  const { panel, expected } = runPanel(block);
  const pre = panel.querySelector("pre");
  pre.innerHTML = Runner.isReady ? "" : `<span class="note">Downloading Python (about 10 MB, only the first time)…</span>`;
  setStatus(panel, Runner.isReady ? "running…" : "loading…");
  btn.classList.add("running");
  btn.textContent = "stop";

  const result = await Runner.run(code);
  btn.classList.remove("running");
  btn.textContent = "run";

  if (result.loadError) {
    pre.innerHTML = `<span class="err">Couldn't load Python: ${esc(result.loadError)}. Check your connection and press run again.</span>`;
    setStatus(panel, "");
    return;
  }
  if (result.stopped) {
    pre.innerHTML = result.stopped === "timeout"
      ? `<span class="err">Stopped after 15 seconds. Is there a loop that never ends?</span>`
      : `<span class="note">Stopped.</span>`;
    setStatus(panel, "");
    return;
  }
  const errLines = result.error ? errorLines(result.error) : [];
  const shown = result.chunks.map(([text, isErr]) => isErr ? `<span class="err">${esc(text)}</span>` : esc(text)).join("") +
    (errLines.length ? `<span class="err">${esc(errLines.join("\n"))}</span>` : "");
  pre.innerHTML = shown || `<span class="note">(nothing printed)</span>`;

  // Like the checker: what was printed, plus the error's last line if it crashed.
  const printed = result.chunks.filter(([, isErr]) => !isErr).map(([text]) => text).join("") + (errLines.at(-1) ?? "");
  if (!expected) setStatus(panel, result.error ? "error" : "done", result.error ? "differs" : "");
  else if (sameOutput(expected.querySelector("pre").textContent, printed)) setStatus(panel, "✓ matches", "ok");
  else setStatus(panel, "differs from the output", "differs");
}

function toggleEdit(block) {
  const btn = block.querySelector(".edit-btn");
  const pre = block.querySelector("pre");
  let box = block.querySelector(".code-edit");
  if (box) {   // "reset": throw the edits away and show the original again
    box.remove();
    pre.hidden = false;
    btn.textContent = "edit";
    return;
  }
  box = document.createElement("textarea");
  box.className = "code-edit";
  box.spellcheck = false;
  box.setAttribute("autocapitalize", "off");
  box.setAttribute("autocorrect", "off");
  box.setAttribute("wrap", "off");
  box.setAttribute("aria-label", "Edit this example");
  box.value = pre.querySelector("code").innerText.replace(/\n$/, "");
  pre.hidden = true;
  pre.after(box);
  const fit = () => { box.style.height = "auto"; box.style.height = box.scrollHeight + "px"; };
  box.addEventListener("input", fit);
  box.addEventListener("keydown", (ev) => {
    if (ev.key === "Tab" && !ev.shiftKey) {   // indent instead of leaving the box
      ev.preventDefault();
      box.setRangeText("    ", box.selectionStart, box.selectionEnd, "end");
      fit();
    } else if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey)) {
      ev.preventDefault();
      runBlock(block);
    }
  });
  fit();
  box.focus({ preventScroll: true });
  btn.textContent = "reset";
}

function setupRunner() {
  document.addEventListener("click", (ev) => {
    const run = ev.target.closest(".run-btn");
    if (run) return void runBlock(run.closest(".code"));
    const edit = ev.target.closest(".edit-btn");
    if (edit) return void toggleEdit(edit.closest(".code"));
    const close = ev.target.closest(".run-close");
    if (close) close.closest(".run-out").remove();
  });
}

/* ------------------------------------------------------------ review notes */
// While reviewing a page, tap any paragraph, heading, list item or example to leave a note on it:
// a change you want, or a question. Notes are kept in this browser (localStorage), so there's no
// account or server. The notes page (#/notes) gathers them all and copies them as one tidy list
// to paste to Claude in a single message.
const Review = {
  KEY: "pywiki-notes",
  on: false,
  entry: null,     // the entry being shown, or null on other pages
  targets: [],     // the elements on this page a note can attach to

  load() { try { return JSON.parse(localStorage.getItem(this.KEY)) || {}; } catch { return {}; } },
  save(all) {
    for (const id of Object.keys(all)) if (!all[id].length) delete all[id];
    localStorage.setItem(this.KEY, JSON.stringify(all));
  },
  notesFor(id) { return this.load()[id] || []; },
  total() { return Object.values(this.load()).reduce((n, list) => n + list.length, 0); },

  // A short, recognisable description of an element, used to find it again and to quote it.
  describe(el) {
    if (el.matches(".code")) {
      const first = (el.querySelector(".code-edit")?.value ?? el.querySelector("code").innerText).split("\n").find((l) => l.trim()) || "";
      return `the example starting \`${first.trim().slice(0, 60)}\``;
    }
    if (el.matches(".output")) return `the output: \`${el.querySelector("pre").textContent.trim().split("\n")[0].slice(0, 60)}\``;
    const text = el.innerText.replace(/\s+/g, " ").trim();
    return `"${text.length > 90 ? text.slice(0, 87) + "…" : text}"`;
  },

  afterRender() {
    const hash = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/");
    this.entry = byId.get(`${hash[0]}/${hash[1]}`) || null;
    this.targets = this.entry
      ? [...document.querySelectorAll(".entry-head h1, .entry-head .lead, .prose > :not(ul):not(ol), .prose li")]
      : [];
    this.targets.forEach((el, i) => { el.dataset.noteIdx = i; });
    if (!this.entry) this.setMode(false);
    else this.setMode(this.on, false);
    this.refreshCounts();
  },

  setMode(on, scroll = true) {
    this.on = on && !!this.entry;
    document.body.classList.toggle("reviewing", this.on);
    const btn = $(".review-btn");
    if (btn) btn.setAttribute("aria-pressed", String(this.on));
    this.drawNotes();
    this.drawBar();
  },

  refreshCounts() {
    const n = this.entry ? this.notesFor(this.entry.id).length : 0;
    const c = $(".review-count");
    if (c) c.textContent = n ? ` · ${n}` : "";
    const foot = $("#siteFoot .notes-link");
    const total = this.total();
    if (foot) foot.hidden = !total;
  },

  // Find the element a saved note belongs to: by its quote first (survives edits above it), then by position.
  targetFor(note) {
    return this.targets.find((el) => this.describe(el) === note.quote) || this.targets[note.idx] || null;
  },

  drawNotes() {
    // (.fc-note / .fc-editor belong to the flashcards page, which draws its own)
    for (const el of document.querySelectorAll(".note-card:not(.fc-note), .note-editor:not(.fc-editor)")) el.remove();
    for (const el of document.querySelectorAll(".has-note")) el.classList.remove("has-note");
    if (!this.on) return;
    const notes = this.notesFor(this.entry.id);
    const pageNotes = [];
    for (const note of notes) {
      const el = note.idx === -1 ? null : this.targetFor(note);
      if (!el) { pageNotes.push(note); continue; }
      el.classList.add("has-note");
      this.placeAfter(el, this.card(note));
    }
    const head = $(".entry-head");
    for (const note of pageNotes.reverse()) head.after(this.card(note, true));
  },

  // Notes go after the element; for a list item, inside it (a <div> can't sit between <li>s).
  placeAfter(el, node) {
    if (el.matches("li")) el.append(node);
    else {
      let after = el;
      if (el.matches(".code") && after.nextElementSibling?.matches(".output")) after = after.nextElementSibling;  // keep code and output together
      while (after.nextElementSibling?.matches(".run-out")) after = after.nextElementSibling;
      while (after.nextElementSibling?.matches(".note-card, .note-editor")) after = after.nextElementSibling;
      after.after(node);
    }
  },

  card(note, page = false) {
    const div = document.createElement("div");
    div.className = "note-card";
    div.dataset.noteId = note.id;
    div.innerHTML = `<span class="note-label">${page ? "note on the whole page" : "your note"}</span>
      <p>${esc(note.text)}</p><button class="btn note-edit" type="button">edit</button>`;
    return div;
  },

  openEditor(el, note = null) {
    for (const ed of document.querySelectorAll(".note-editor")) ed.remove();
    const ed = document.createElement("div");
    ed.className = "note-editor";
    ed.innerHTML = `<span class="note-label">${el ? `note on ${esc(this.describe(el))}` : "note on the whole page"}</span>
      <textarea rows="3" placeholder="A change you want, or a question…"></textarea>
      <div class="note-actions"><button class="btn note-save" type="button">save</button>
      <button class="btn note-cancel" type="button">cancel</button>
      ${note ? `<button class="btn note-delete" type="button">delete</button>` : ""}</div>`;
    const box = ed.querySelector("textarea");
    box.value = note ? note.text : "";
    ed.querySelector(".note-save").onclick = () => {
      const text = box.value.trim();
      const all = this.load();
      const list = all[this.entry.id] || (all[this.entry.id] = []);
      if (note) { const n = list.find((x) => x.id === note.id); if (n) n.text = text; if (!text) list.splice(list.indexOf(n), 1); }
      else if (text) list.push({ id: Date.now().toString(36), idx: el ? +el.dataset.noteIdx : -1, quote: el ? this.describe(el) : "", text, file: this.entry.file, title: this.entry.title });
      this.save(all);
      this.drawNotes(); this.drawBar(); this.refreshCounts();
    };
    ed.querySelector(".note-cancel").onclick = () => this.drawNotes();
    const del = ed.querySelector(".note-delete");
    if (del) del.onclick = () => {
      const all = this.load();
      all[this.entry.id] = (all[this.entry.id] || []).filter((x) => x.id !== note.id);
      this.save(all);
      this.drawNotes(); this.drawBar(); this.refreshCounts();
    };
    if (el) this.placeAfter(el, ed);
    else $(".entry-head").after(ed);
    box.focus({ preventScroll: true });
    ed.scrollIntoView({ block: "nearest", behavior: "smooth" });
  },

  drawBar() {
    let bar = $("#reviewBar");
    if (!this.on) { bar?.remove(); return; }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "reviewBar";
      bar.className = "review-bar";
      document.body.append(bar);
    }
    const n = this.notesFor(this.entry.id).length;
    bar.innerHTML = `<span class="rb-text">Tap to note${n ? ` · <b>${n}</b>` : ""}</span>
      <button class="btn rb-page" type="button">page note</button>
      <a class="btn rb-all" href="#/notes">all notes</a>
      <button class="btn rb-done" type="button">done</button>`;
  },

  // The text you paste to Claude.
  // All pages' notes, or just one page's when given its id.
  exportText(onlyId) {
    const all = this.load();
    const ids = Object.keys(all).filter((id) => !onlyId || id === onlyId);
    const count = ids.reduce((n, id) => n + all[id].length, 0);
    let out = `py.wiki review notes: ${count} note${count === 1 ? "" : "s"} on ${ids.length} page${ids.length === 1 ? "" : "s"}\n`;
    for (const id of ids) {
      const notes = all[id];
      const e = byId.get(id);
      out += `\n## ${e ? e.title : notes[0].title} (${e ? e.file : notes[0].file})\n`;
      notes.forEach((n, i) => { out += `${i + 1}. ${n.idx === -1 ? "Whole page" : `On ${n.quote}`}\n   → ${n.text.replace(/\n/g, "\n     ")}\n`; });
    }
    return out;
  },

  setup() {
    // Capture phase, so in review mode a tap makes a note instead of following a link or opening a hover card.
    document.addEventListener("click", (ev) => {
      if (ev.target.closest(".review-btn")) { this.setMode(!this.on); return; }
      if (ev.target.closest(".rb-done")) { this.setMode(false); return; }
      if (ev.target.closest(".rb-page")) { this.openEditor(null); return; }
      const editBtn = ev.target.closest(".note-edit");
      if (editBtn) {
        const id = editBtn.closest(".note-card").dataset.noteId;
        const note = this.notesFor(this.entry.id).find((n) => n.id === id);
        const el = note.idx === -1 ? null : this.targetFor(note);
        editBtn.closest(".note-card").remove();
        this.openEditor(el, note);
        return;
      }
      if (!this.on || ev.target.closest(".note-editor, .note-card, .review-bar, button, textarea, .topbar")) return;
      const el = ev.target.closest("[data-note-idx]");
      if (!el) return;
      ev.preventDefault();
      ev.stopPropagation();
      this.openEditor(el);
    }, true);
  },
};

function drawNotes() {
  const all = Review.load();
  const ids = Object.keys(all);
  const body = ids.map((id) => {
    const e = byId.get(id);
    const notes = all[id];
    return `<section class="notes-page panel"><h2><a href="#/${id}">${esc(e ? e.title : notes[0].title)}</a>
      <span>${notes.length}</span></h2>
      <ol>${notes.map((n) => `<li><span class="note-on">${n.idx === -1 ? "whole page" : esc(n.quote)}</span>${esc(n.text)}</li>`).join("")}</ol>
      <div class="notes-page-tools">
        <button class="btn notes-copy" type="button" data-page="${esc(id)}">copy this page</button>
        <button class="btn notes-clear" type="button" data-page="${esc(id)}">clear</button>
      </div></section>`;
  }).join("");
  render(`
    ${crumbs(`<a href="#/">home</a>`, "notes")}
    <h1>Review notes</h1>
    <p class="lead">${ids.length
      ? `${Review.total()} note${Review.total() === 1 ? "" : "s"} on ${ids.length} page${ids.length === 1 ? "" : "s"}.`
      : `No notes yet. On any page, press <b>✎ review</b>, then tap a paragraph, heading or example to note a change or a question.`}</p>
    ${ids.length ? `<div class="notes-tools"><button class="btn notes-copy" type="button">copy all</button></div>${body}
      <div class="notes-tools bottom"><button class="btn notes-clear" type="button">clear all</button></div>` : ""}
  `, "Review notes");
  // Copy buttons: "copy all" at the top, "copy this page" on each page (data-page holds its id).
  document.querySelectorAll(".notes-copy").forEach((btn) => btn.addEventListener("click", async () => {
    const label = btn.textContent;
    try { await navigator.clipboard.writeText(Review.exportText(btn.dataset.page)); btn.textContent = "copied ✓"; }
    catch { btn.textContent = "couldn't copy"; }
    setTimeout(() => { btn.textContent = label; }, 1600);
  }));
  // Clear buttons ask first, in a pop-up with its own OK and Cancel, so a double tap can't delete by accident.
  document.querySelectorAll(".notes-clear").forEach((btn) => btn.addEventListener("click", () => {
    const page = btn.dataset.page;
    const n = page ? Review.load()[page].length : Review.total();
    const what = n === 1 ? "this note" : `${page ? "these" : "all"} ${n} notes`;
    const where = page ? ` on ${byId.get(page)?.title ?? "this page"}` : "";
    if (!confirm(`Delete ${what}${where}? This can't be undone.`)) return;
    if (page) {
      const all = Review.load();
      delete all[page];
      Review.save(all);
    } else {
      localStorage.removeItem(Review.KEY);
    }
    drawNotes();
    Review.refreshCounts();
  }));
}

/* ------------------------------------------------------------ flashcards */
// Review a page in small pieces. Each card is one part of the page: its summary, the text before the
// first heading, then each ## or ### section. They're cut from the page as it is now, so once an edit
// is applied the card shows it.
//
// ✓ marks a card checked (kept in this browser). The check remembers the card's text, so a card whose
// text changes comes back unchecked. ✎ edit opens the section's own Markdown from the .md file; what
// you write is saved as a review note ("replace this section with: ..."), exported with your other notes.
// Same as tools/build.py's slugify(): "Global and nonlocal" -> "global-and-nonlocal".
const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const Cards = {
  KEY: "pywiki-cards",
  entry: null, cards: [], at: 0, mode: null,   // mode: null, "edit" or "note"

  load() { try { return JSON.parse(localStorage.getItem(this.KEY)) || {}; } catch { return {}; } },
  // A short fingerprint of a card's text, so a changed card counts as unchecked again.
  hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); },
  isChecked(card) { return this.load()[this.entry.id]?.[card.key] === card.hash; },
  setChecked(card, on) {
    const all = this.load();
    const page = all[this.entry.id] || (all[this.entry.id] = {});
    if (on) page[card.key] = card.hash; else delete page[card.key];
    if (!Object.keys(page).length) delete all[this.entry.id];
    localStorage.setItem(this.KEY, JSON.stringify(all));
  },
  checkedCount() { return this.cards.filter((c) => this.isChecked(c)).length; },

  // Split a page's Markdown into [{ key, title, md }], skipping the front matter and never splitting
  // inside a ``` code block. The first item is the text before any heading (it may be empty).
  splitMarkdown(text) {
    const body = text.replace(/^---\n[\s\S]*?\n---\n/, "");
    const parts = [{ title: "", lines: [] }];
    let inCode = false;
    for (const line of body.split("\n")) {
      if (/^```/.test(line)) inCode = !inCode;
      const h = !inCode && line.match(/^#{2,3}\s+(.*)$/);
      if (h) parts.push({ title: h[1].trim(), lines: [line] });
      else parts.at(-1).lines.push(line);
    }
    return parts.map((p) => ({ title: p.title, md: p.lines.join("\n").trim() }));
  },
  // The same split on the built HTML: a new part at each <h2> or <h3>.
  splitHtml(html) {
    const box = document.createElement("div");
    box.innerHTML = html;
    const parts = [{ heading: null, nodes: [] }];
    for (const node of [...box.children]) {
      if (/^H[23]$/.test(node.tagName)) parts.push({ heading: node, nodes: [] });
      else parts.at(-1).nodes.push(node);
    }
    return parts;
  },

  async open(e) {
    this.entry = e; this.cards = []; this.mode = null;
    render(`${crumbs(`<a href="#/">home</a>`, `<a href="#/${e.section}">${esc(e.section)}</a>`, `<a href="#/${e.id}">${esc(e.slug)}</a>`, "cards")}
      <p class="loading"><span class="t-com"># cutting the page into cards...</span></p>`, `${e.title} cards`);
    let mdParts = null;
    try {
      const res = await fetch(e.file, { cache: "no-cache" });
      if (res.ok) mdParts = this.splitMarkdown(await res.text());
    } catch { /* opened from disk: cards still work, editing falls back to notes */ }
    if (this.entry !== e) return;   // moved on while loading
    const htmlParts = this.splitHtml(e.html);
    // The two splits should line up one to one. If they don't, keep the cards but turn off editing.
    const matched = mdParts && mdParts.length === htmlParts.length;
    const seen = new Map();
    const keyFor = (title) => { const k = slugify(title) || "section"; const n = (seen.get(k) || 0) + 1; seen.set(k, n); return n > 1 ? `${k}-${n}` : k; };
    this.cards.push({ key: "summary", label: "Summary", title: e.title, html: `<p class="fc-summary">${esc(e.summary)}</p>`, md: e.summary, summary: true });
    htmlParts.forEach((part, i) => {
      const md = matched ? mdParts[i].md : null;
      if (!part.heading && !part.nodes.length) return;   // nothing before the first heading
      this.cards.push({
        key: part.heading ? keyFor(part.heading.textContent) : "intro",
        label: part.heading ? (part.heading.tagName === "H3" ? "Entry" : "Section") : "Introduction",
        title: part.heading ? part.heading.innerHTML : e.title,
        html: part.nodes.map((n) => n.outerHTML).join(""),
        md,
      });
    });
    for (const c of this.cards) c.hash = this.hash(c.md ?? c.html);
    const first = this.cards.findIndex((c) => !this.isChecked(c));
    this.at = first === -1 ? this.cards.length : first;   // past the end = the "all checked" card
    this.draw();
  },

  notesForCard(card) { return Review.notesFor(this.entry.id).filter((n) => n.card === card.key); },
  // The quote stored with a note is the same text the page's review mode uses, so in review mode the
  // note shows up under the matching heading on the page itself.
  quoteFor(card) {
    if (card.summary) return Review.describe(Object.assign(document.createElement("p"), { innerText: this.entry.summary }));
    const h = document.createElement("div"); h.innerHTML = card.title;
    return card.key === "intro" ? "the introduction" : `"${h.textContent.replace(/\s+/g, " ").trim().slice(0, 87)}"`;
  },

  draw() {
    const e = this.entry, n = this.cards.length, done = this.checkedCount();
    const dots = this.cards.map((c, i) => `<button class="fc-dot${this.isChecked(c) ? " checked" : ""}${i === this.at ? " here" : ""}" type="button" data-i="${i}" aria-label="card ${i + 1}"></button>`).join("");
    const card = this.cards[this.at];
    const head = `${crumbs(`<a href="#/">home</a>`, `<a href="#/${e.section}">${esc(e.section)}</a>`, `<a href="#/${e.id}">${esc(e.slug)}</a>`, "cards")}
      <div class="fc-head"><h1>${titleIsCode(e) ? `<code>${esc(e.title)}</code>` : esc(e.title)}</h1>
        <span class="fc-count">${card ? `card ${this.at + 1} of ${n} · ` : ""}${done} checked</span></div>
      <div class="fc-dots">${dots}</div>`;
    if (!card) { render(head + this.endCard(), `${e.title} cards`); this.wire(); return; }
    const checked = this.isChecked(card);
    const notes = this.notesForCard(card);
    render(`${head}
      <article class="flashcard panel${checked ? " checked" : ""}">
        <div class="fc-label">${esc(card.label)}${checked ? `<span class="fc-ok">✓ checked</span>` : ""}</div>
        ${card.summary || card.key === "intro" ? "" : `<h2 class="fc-title">${card.title}</h2>`}
        <div class="prose fc-body">${card.html}</div>
      </article>
      ${notes.map((note) => `<div class="note-card fc-note${note.kind === "edit" ? " fc-rewrite" : ""}"><span class="note-label">${note.kind === "edit" ? "your rewrite (in your notes)" : "your note"}</span>
        <p>${esc(note.kind === "edit" ? note.text.replace(/^Replace this (section|summary) with:\n/, "") : note.text)}</p>
        <button class="btn note-edit" type="button" data-note="${esc(note.id)}">edit</button></div>`).join("")}
      <div class="fc-editor-slot"></div>
      <div class="fc-actions">
        <button class="btn fc-prev" type="button" ${this.at === 0 ? "disabled" : ""} aria-label="previous card">←</button>
        <button class="btn fc-edit" type="button" ${card.md == null ? "disabled title=\"couldn't load this page's Markdown\"" : ""}>✎ edit</button>
        <button class="btn fc-notebtn" type="button">note</button>
        <button class="btn fc-ok-btn" type="button">${checked ? "next →" : "✓ looks good"}</button>
      </div>`, `${e.title} cards`);
    // Example output stays hidden until tapped: guess what it prints first.
    for (const out of document.querySelectorAll(".fc-body .output")) {
      out.classList.add("veiled");
      out.insertAdjacentHTML("beforeend", `<button class="fc-reveal" type="button">what does it print? <b>tap to show</b></button>`);
    }
    this.wire();
  },

  endCard() {
    const e = this.entry, notes = Review.notesFor(e.id);
    const asked = notes.some((x) => x.kind === "done");
    const list = bySection.get(e.section);
    const next = list.slice(list.indexOf(e) + 1).find((x) => x.status === "draft");
    const all = this.checkedCount() === this.cards.length;
    return `<article class="flashcard panel fc-end">
      <div class="fc-label">${all ? "All checked" : "End of the deck"}</div>
      <h2 class="fc-title">${all ? `Every card on ${esc(e.title)} is checked.` : `${this.checkedCount()} of ${this.cards.length} cards checked.`}</h2>
      ${all && e.status === "draft" ? (asked
        ? `<p class="fc-muted">You've asked for it to be marked reviewed in your notes.</p>`
        : `<button class="btn fc-done" type="button">add a note: mark ${esc(e.title)} reviewed</button>`) : ""}
      ${!all ? `<p class="fc-muted">Tap a dot above to go back to a card you skipped.</p>` : ""}
      <div class="fc-end-links">
        ${next ? `<a class="btn" href="#/cards/${next.id}">next page: ${esc(next.title)} →</a>` : ""}
        <a class="btn" href="#/notes">your notes</a>
      </div></article>`;
  },

  go(i) { this.at = Math.max(0, Math.min(i, this.cards.length)); this.mode = null; this.draw(); window.scrollTo(0, 0); },

  saveNote(card, kind, text, existing) {
    const all = Review.load();
    const list = all[this.entry.id] || (all[this.entry.id] = []);
    if (existing) {
      const n = list.find((x) => x.id === existing.id);
      if (n) { if (text) n.text = text; else list.splice(list.indexOf(n), 1); }
    } else if (text) {
      list.push({ id: Date.now().toString(36), idx: card ? -2 : -1, quote: card ? this.quoteFor(card) : "", text,
        file: this.entry.file, title: this.entry.title, card: card?.key, kind });
    }
    Review.save(all);
    Review.refreshCounts();
  },

  openEditor(kind, existing = null) {
    const card = this.cards[this.at];
    const slot = $(".fc-editor-slot");
    const isEdit = kind === "edit";
    const what = card.summary ? "summary" : "section";
    const start = existing
      ? (isEdit ? existing.text.replace(/^Replace this (section|summary) with:\n/, "") : existing.text)
      : (isEdit ? card.md : "");
    slot.innerHTML = `<div class="note-editor fc-editor${isEdit ? " fc-md" : ""}">
      <span class="note-label">${isEdit ? `rewrite this ${what} (Markdown, as in the .md file)` : "note on this card"}</span>
      <textarea rows="${isEdit ? Math.min(18, Math.max(5, start.split("\n").length + 1)) : 3}" spellcheck="${isEdit ? "false" : "true"}"
        placeholder="${isEdit ? "" : "A change you want, or a question…"}"></textarea>
      <div class="note-actions"><button class="btn note-save" type="button">save to notes</button>
        <button class="btn note-cancel" type="button">cancel</button>
        ${existing ? `<button class="btn note-delete" type="button">delete</button>` : ""}</div></div>`;
    const box = slot.querySelector("textarea");
    box.value = start;
    $(".fc-actions").hidden = true;
    slot.querySelector(".note-save").onclick = () => {
      let text = box.value.trim();
      if (isEdit && text === (card.md || "").trim()) { this.draw(); return; }   // nothing changed
      if (isEdit && text) text = `Replace this ${what} with:\n${text}`;
      this.saveNote(card, kind, text, existing);
      this.draw();
    };
    slot.querySelector(".note-cancel").onclick = () => this.draw();
    const del = slot.querySelector(".note-delete");
    if (del) del.onclick = () => { this.saveNote(card, kind, "", existing); this.draw(); };
    box.focus({ preventScroll: true });
    slot.scrollIntoView({ block: "nearest", behavior: "smooth" });
  },

  wire() {
    const card = this.cards[this.at];
    document.querySelectorAll(".fc-dot").forEach((d) => d.onclick = () => this.go(+d.dataset.i));
    $(".fc-prev")?.addEventListener("click", () => this.go(this.at - 1));
    $(".fc-ok-btn")?.addEventListener("click", () => {
      if (!this.isChecked(card)) this.setChecked(card, true);
      // on to the next card that isn't checked yet (or the end)
      const next = this.cards.findIndex((c, i) => i > this.at && !this.isChecked(c));
      this.go(next === -1 ? this.cards.length : next);
    });
    $(".fc-edit")?.addEventListener("click", () => this.openEditor("edit", this.notesForCard(card).find((n) => n.kind === "edit")));
    $(".fc-notebtn")?.addEventListener("click", () => this.openEditor("note"));
    document.querySelectorAll(".fc-note .note-edit").forEach((b) => b.onclick = () => {
      const note = this.notesForCard(card).find((n) => n.id === b.dataset.note);
      this.openEditor(note.kind === "edit" ? "edit" : "note", note);
    });
    document.querySelectorAll(".fc-reveal").forEach((b) => b.onclick = () => { b.closest(".output").classList.remove("veiled"); b.remove(); });
    $(".fc-done")?.addEventListener("click", () => {
      this.saveNote(null, "done", "Checked every card on this page: mark it reviewed.");
      this.draw();
    });
  },
};

function drawCards(id) {
  const e = id ? byId.get(id) : reviewQueue()[0]?.e;
  if (!e) { drawNotFound(`cards/${id}`); return; }
  if (!id) { location.replace(`#/cards/${e.id}`); return; }
  Cards.open(e);
}

// Arrow keys: → is "looks good" (or next), ← goes back a card.
document.addEventListener("keydown", (ev) => {
  if (!Cards.entry || !location.hash.startsWith("#/cards/") || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (ev.key === "ArrowRight") $(".fc-ok-btn, .fc-end-links .btn")?.click();
  else if (ev.key === "ArrowLeft" && Cards.at > 0) Cards.go(Cards.at - 1);
});

start();
