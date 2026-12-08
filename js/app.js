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
  drawFooter();
  setupSearch();
  setupHovercards();
  setupMisc();
  window.addEventListener("hashchange", route);
  route();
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
}

// Site footer: how the examples are checked, where the full reference lives, and when the data was built.
function drawFooter() {
  const built = DATA.built ? new Date(DATA.built + "T12:00:00Z").toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "";
  $("#siteFoot").innerHTML = `Each example is run on Python 3.13.<span class="sep">·</span>` +
    `Full reference: <a href="https://docs.python.org/3.13/" target="_blank" rel="noopener">the official Python docs ↗</a>` +
    (built ? `<span class="sep">·</span>Last built ${esc(built)}` : "");
}

/* ------------------------------------------------------------ router */
function route() {
  const parts = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/").filter(Boolean);
  const [section, slug, anchor] = parts;
  if (!section) drawHome();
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
    <div class="section-head"><h2>Chapters</h2><span class="kbd-hint">press <kbd>/</kbd> to search</span></div>
    <div class="cards">${cards}</div>
    ${wanted ? `<div class="section-head"><h2>Wanted</h2><span>linked from entries, not written yet</span></div>
    <div class="wanted">${wanted}</div>` : ""}
  `);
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
      <button type="button" class="copy" data-tree="open">expand all</button>
      <button type="button" class="copy" data-tree="close">collapse all</button>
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
  const related = e.related.map((r) => r.href
    ? `<a class="chip" href="${r.href}">${esc(r.label)}</a>`
    : `<span class="chip missing" title="not written yet">${esc(r.label)}</span>`).join("");

  render(`
    ${crumbs(`<a href="#/">home</a>`, `<a href="#/${s.id}">${esc(s.id)}</a>`, esc(e.slug))}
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
    ${related ? `<section class="related"><h2>Related</h2><div class="chips">${related}</div></section>` : ""}
    <nav class="pager">
      ${prev ? `<a class="panel prev" href="#/${prev.id}"><small>← previous</small>${esc(prev.title)}</a>` : ""}
      ${next ? `<a class="panel next" href="#/${next.id}"><small>next →</small>${esc(next.title)}</a>` : ""}
    </nav>
    <footer class="entry-foot">
      <span>${esc(e.file)}</span>
      <a href="https://github.com/${REPO}/blob/HEAD/${encodeURI(e.file)}" target="_blank" rel="noopener">view / edit on GitHub ↗</a>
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

function setupSearch() {
  const input = $("#search"), list = $("#results");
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

  function show() {
    const q = input.value.trim().toLowerCase().replace(/\(\)$/, "");
    if (!q) { list.hidden = true; return; }
    let scored = SEARCH.map((e) => [score(e, q), e]).filter(([s]) => s > 0);
    // Typo matches (scores 5-25) only help when nothing matches the name itself.
    if (scored.some(([s]) => s >= 50)) scored = scored.filter(([s]) => s >= 30 || s === 10);
    hits = scored.sort((a, b) => b[0] - a[0]).slice(0, 8).map(([, e]) => e);
    active = 0;
    list.innerHTML = hits.length
      ? hits.map((e, n) => `<li class="${n === 0 ? "active" : ""}" role="option"><a href="${e.href}">
          <span class="r-section">${esc(e.label)}</span><span class="r-title">${esc(e.title)}</span>
          <span class="r-summary">${esc(e.summary)}</span></a></li>`).join("")
      : `<li class="empty">No match for "${esc(input.value)}" yet. Maybe it's a page to write?</li>`;
    list.hidden = false;
  }
  function move(by) {
    if (!hits.length) return;
    active = (active + by + hits.length) % hits.length;
    [...list.children].forEach((li, n) => li.classList.toggle("active", n === active));
  }
  function close() { list.hidden = true; input.value = ""; input.blur(); }

  input.addEventListener("input", show);
  input.addEventListener("focus", show);
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowDown") { ev.preventDefault(); move(1); }
    else if (ev.key === "ArrowUp") { ev.preventDefault(); move(-1); }
    else if (ev.key === "Enter" && hits[active]) { location.hash = hits[active].href; close(); }
    else if (ev.key === "Escape") close();
  });
  list.addEventListener("click", (ev) => { if (ev.target.closest("a")) close(); });
  document.addEventListener("click", (ev) => { if (!ev.target.closest(".search")) list.hidden = true; });
  document.addEventListener("keydown", (ev) => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if (!typing && (ev.key === "/" || (ev.key === "k" && (ev.ctrlKey || ev.metaKey)))) {
      ev.preventDefault();
      input.focus();
    }
  });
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
      const code = copy.closest(".code").querySelector("code").innerText;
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

start();
