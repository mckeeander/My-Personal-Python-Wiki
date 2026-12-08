#!/usr/bin/env python3
"""Build data/entries.json from the Markdown files in content/.

Run it from anywhere:   python3 tools/build.py      (add -v to list unwritten links)

Every entry is one Markdown file, content/<section>/<slug>.md, that starts with
a small "front matter" block between two --- lines (see README.md). This script:

  1. reads every entry and its front matter,
  2. turns the Markdown body into HTML (a small converter written below),
  3. colours Python code using Python's own tokenizer (the `tokenize` module),
  4. links glossary terms and [[wiki links]] between entries,
  5. writes everything to one JSON file that the site loads.

It only uses the standard library, so there is nothing to install.
"""

import builtins
import hashlib
import html
import io
import json
import keyword
import re
import sys
import tokenize
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
OUT = ROOT / "data" / "entries.json"

STATUSES = ("draft", "reviewed", "mastered")
REQUIRED = ("title", "summary")
VERBOSE = "-v" in sys.argv

warnings: list[str] = []
errors: list[str] = []
wanted: dict[str, set[str]] = {}  # link target not written yet -> entries that link to it


def want(ref: str, entry: dict) -> None:
    wanted.setdefault(ref.strip().removesuffix("()"), set()).add(entry["id"])


# ---------------------------------------------------------------- front matter

def parse_front_matter(text: str, where: str) -> tuple[dict, str]:
    """Split a file into (metadata dict, Markdown body).

    Supports exactly two kinds of line, which is all the wiki needs:
        key: some text
        key: [item one, item two]
    """
    if not text.startswith("---\n"):
        raise ValueError(f"{where}: the file must start with a --- line")
    end = text.find("\n---\n", 4)
    if end == -1:
        raise ValueError(f"{where}: no closing --- line after the front matter")

    meta: dict = {}
    for number, line in enumerate(text[4:end].splitlines(), start=2):
        if not line.strip():
            continue
        key, colon, value = line.partition(":")
        if not colon:
            raise ValueError(f"{where}:{number}: expected 'key: value', got {line!r}")
        value = value.strip()
        if value.startswith("[") and value.endswith("]"):
            meta[key.strip()] = [unquote(v) for v in value[1:-1].split(",") if v.strip()]
        else:
            meta[key.strip()] = unquote(value)
    return meta, text[end + 5:]


def unquote(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
        return value[1:-1]
    return value


# ------------------------------------------------------------ syntax highlight

KEYWORDS = set(keyword.kwlist)
SOFT_KEYWORDS = set(keyword.softkwlist)
CONSTANTS = {"True", "False", "None"}
BUILTIN_NAMES = {name for name in dir(builtins) if not name.startswith("_")}
STRING_TOKENS = {tokenize.STRING} | {
    getattr(tokenize, name) for name in ("FSTRING_START", "FSTRING_MIDDLE", "FSTRING_END",
                                         "TSTRING_START", "TSTRING_MIDDLE", "TSTRING_END")
    if hasattr(tokenize, name)
}
SKIP_TOKENS = {tokenize.NEWLINE, tokenize.NL, tokenize.INDENT, tokenize.DEDENT, tokenize.ENDMARKER}


def highlight(code: str) -> str:
    """Return `code` as HTML with <span class="t-..."> around each coloured token."""
    tokens = []
    try:
        for tok in tokenize.generate_tokens(io.StringIO(code).readline):
            tokens.append(tok)
    except (tokenize.TokenError, SyntaxError, IndentationError):
        pass  # unfinished snippet: colour what was read, leave the rest plain

    # tokenize gives (row, column) positions; turn them into offsets in `code`.
    line_starts = [0]
    for line in code.splitlines(keepends=True):
        line_starts.append(line_starts[-1] + len(line))

    def offset(pos: tuple[int, int]) -> int:
        row, col = pos
        return line_starts[min(row - 1, len(line_starts) - 1)] + col

    significant = [t for t in tokens if t.type not in SKIP_TOKENS and t.type != tokenize.COMMENT]
    out, done = [], 0
    for tok in tokens:
        if tok.type in SKIP_TOKENS:
            continue
        start, end = offset(tok.start), offset(tok.end)
        if start < done:  # overlapping token (can happen inside f-strings)
            continue
        out.append(html.escape(code[done:start]))
        css = token_class(tok, significant)
        text = html.escape(code[start:end])
        out.append(f'<span class="t-{css}">{text}</span>' if css else text)
        done = end
    out.append(html.escape(code[done:]))
    return "".join(out)


def token_class(tok, significant) -> str | None:
    if tok.type in STRING_TOKENS:
        return "str"
    if tok.type == tokenize.NUMBER:
        return "num"
    if tok.type == tokenize.COMMENT:
        return "com"
    if tok.type == tokenize.OP:
        return "op"
    if tok.type != tokenize.NAME:
        return None

    i = next((n for n, t in enumerate(significant) if t.start == tok.start), None)
    before = significant[i - 1] if i else None
    after = significant[i + 1] if i is not None and i + 1 < len(significant) else None
    name = tok.string

    if name in CONSTANTS:
        return "const"
    if name in KEYWORDS:
        return "kw"
    if before is not None and before.string in ("def", "class"):
        return "fn"
    if name in SOFT_KEYWORDS and starts_line(tok, before):
        # `match x:` / `case 1:` / `type Alias = ...` are keywords only at the start of a line
        if name in ("match", "case") and tok.line.rstrip().endswith(":"):
            return "kw"
        if name == "type" and after is not None and after.type == tokenize.NAME:
            return "kw"
    if name in BUILTIN_NAMES and not (before is not None and before.string == "."):
        return "bi"
    return None


def starts_line(tok, before) -> bool:
    return before is None or before.start[0] != tok.start[0]


# -------------------------------------------------------------------- Markdown

ANCHOR_HEADING = re.compile(r"^###\s+([A-Za-z_][\w]*\.[A-Za-z_]\w*(?:\(\))?)\s*$")


def find_anchors(body: str) -> list[dict]:
    """### str.split() style headings: each becomes a target of its own.

    Returns [{"title": "str.split()", "anchor": "str-split", "summary": ...}],
    where the summary is the first paragraph under the heading.
    """
    anchors = []
    lines = body.split("\n")
    for i, line in enumerate(lines):
        m = ANCHOR_HEADING.match(line)
        if not m:
            continue
        para, j = [], i + 1
        while j < len(lines) and not lines[j].strip():
            j += 1
        while j < len(lines) and lines[j].strip() and not lines[j].startswith(("```", "#", "|", ">")):
            para.append(lines[j].strip())
            j += 1
        text = re.sub(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", lambda r: r.group(2) or r.group(1), " ".join(para))
        text = re.sub(r"[`*]", "", text)
        anchors.append({"title": m.group(1), "anchor": slugify(m.group(1)), "summary": text})
    return anchors


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


class RefIndex:
    """Finds the entry a [[link]] or `related:` item means.

    Exact names win: [[list]] goes to the entry titled `list` (the type) and
    [[list()]] to the one titled `list()` (the built-in function). Only when
    nothing matches exactly is "()" ignored, so [[range]] still finds range().
    [[builtins/list]] (section/slug) always works too.
    """

    def __init__(self, entries: list[dict]):
        self.exact: dict[str, dict] = {}
        self.loose: dict[str, dict] = {}
        # Glossary entries go last, so [[class]] means the keyword, not the glossary term.
        for entry in sorted(entries, key=lambda e: e["section"] == "glossary"):
            target = {"title": entry["title"], "id": entry["id"], "href": f"#/{entry['id']}", "anchor": ""}
            self.exact[entry["id"].lower()] = target
            for name in [entry["title"], *entry["aliases"]]:
                key = name.strip().lower()
                if key in self.exact and self.exact[key]["id"] != entry["id"]:
                    if entry["section"] == "glossary":
                        continue  # the glossary page is still reachable from the glossary and hover cards
                    warnings.append(f"{entry['file']}: '{name}' also names {self.exact[key]['id']}; links go to the first")
                    continue
                self.exact[key] = target
            for name in [entry["slug"], entry["title"], *entry["aliases"]]:
                self.loose.setdefault(norm(name), target)
            for a in entry["anchors"]:
                anchor_target = {"title": a["title"], "id": entry["id"],
                                 "href": f"#/{entry['id']}/{a['anchor']}", "anchor": a["anchor"]}
                self.exact.setdefault(a["title"].lower(), anchor_target)
                self.loose.setdefault(norm(a["title"]), anchor_target)

    def get(self, ref: str) -> dict | None:
        return self.exact.get(ref.strip().lower()) or self.loose.get(norm(ref))


def norm(ref: str) -> str:
    """How references are compared: case-insensitive, and 'zip()' == 'zip'."""
    return ref.strip().lower().removesuffix("()")


class Renderer:
    """Converts one entry's Markdown body to HTML.

    Supported: ## headings, paragraphs, - and 1. lists, > notes, | tables |,
    ```python / ```output / ```text code blocks, `code`, **bold**, *italic*,
    [text](url) and [[wiki links]] (also [[target|shown text]]).
    """

    def __init__(self, entry: dict, index: "RefIndex", glossary: list):
        self.entry = entry
        self.index = index
        self.glossary = glossary
        self.linked_terms: set[str] = set()  # glossary terms already linked on this page

    # ---- blocks
    def render(self, text: str) -> str:
        lines = text.strip("\n").split("\n")
        out, i = [], 0
        while i < len(lines):
            line = lines[i]
            if fence := re.match(r"^```(\w*)\s*(.*)$", line):
                lang, flags = fence.group(1) or "python", fence.group(2).split()
                body, i = [], i + 1
                while i < len(lines) and lines[i].rstrip() != "```":
                    body.append(lines[i])
                    i += 1
                i += 1
                out.append(self.code_block(lang, "\n".join(body), flags))
            elif not line.strip():
                i += 1
            elif h := re.match(r"^(#{2,4})\s+(.*)$", line):
                level, title = len(h.group(1)), h.group(2).strip()
                out.append(f'<h{level} id="{slugify(title)}">{self.inline(title, link_terms=False)}</h{level}>')
                i += 1
            elif re.match(r"^\s*([-*]|\d+\.)\s+", line):
                i = self.list_block(lines, i, out)
            elif line.startswith(">"):
                quote = []
                while i < len(lines) and lines[i].startswith(">"):
                    quote.append(lines[i][1:].strip())
                    i += 1
                out.append(f'<aside class="note">{self.inline(" ".join(quote))}</aside>')
            elif line.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|$", lines[i + 1].strip()):
                i = self.table(lines, i, out)
            else:
                para = []
                while i < len(lines) and lines[i].strip() and not self.starts_block(lines[i]):
                    para.append(lines[i].strip())
                    i += 1
                text = " ".join(para)
                # A paragraph that is nothing but one bit of code (a long signature, say) goes in a
                # box that scrolls sideways, instead of wrapping and breaking the code midway.
                if re.fullmatch(r"`[^`]+`", text):
                    out.append(f'<p class="code-line">{self.inline(text)}</p>')
                else:
                    out.append(f"<p>{self.inline(text)}</p>")
        return "\n".join(out)

    @staticmethod
    def starts_block(line: str) -> bool:
        return bool(re.match(r"^(```|#{2,4}\s|>|\|)", line) or re.match(r"^\s*([-*]|\d+\.)\s+", line))

    def list_block(self, lines, i, out) -> int:
        ordered = bool(re.match(r"^\s*\d+\.", lines[i]))
        items: list[list[str]] = []
        while i < len(lines) and lines[i].strip():
            line = lines[i]
            if m := re.match(r"^\s*(?:[-*]|\d+\.)\s+(.*)$", line):
                items.append([m.group(1)])
            elif line.startswith((" ", "\t")) and items:
                items[-1].append(line.strip())  # continuation of the previous item
            else:
                break
            i += 1
        tag = "ol" if ordered else "ul"
        body = "".join(f"<li>{self.inline(' '.join(item))}</li>" for item in items)
        out.append(f"<{tag}>{body}</{tag}>")
        return i

    def table(self, lines, i, out) -> int:
        def cells(row: str) -> list[str]:
            # split on | but not on \| (an escaped pipe inside a cell)
            inner = row.strip().removeprefix("|").removesuffix("|")
            return [c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", inner)]
        head = cells(lines[i])
        i += 2
        rows = []
        while i < len(lines) and lines[i].startswith("|"):
            rows.append(cells(lines[i]))
            i += 1
        th = "".join(f"<th>{self.inline(c, link_terms=False)}</th>" for c in head)
        trs = "".join("<tr>" + "".join(f"<td>{self.inline(c)}</td>" for c in r) + "</tr>" for r in rows)
        out.append(f'<div class="table-wrap"><table><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table></div>')
        return i

    def code_block(self, lang: str, code: str, flags: list[str]) -> str:
        if lang in ("python", "py"):
            if "norun" in flags:  # can't run unattended (input(), command-line arguments...)
                extra = '<span class="tag">not run by the checker</span>'
            elif "nobrowser" in flags:  # checked, but needs something a browser lacks (processes, sockets...)
                extra = '<span class="tag quiet">runs on a computer, not in the browser</span>'
            else:                 # js/app.js runs these in the browser
                extra = ('<button class="btn run-btn" type="button">run</button>'
                         '<button class="btn edit-btn" type="button">edit</button>')
            return (f'<div class="code"><div class="code-head"><span>python</span>{extra}'
                    f'<button class="btn copy" type="button">copy</button></div>'
                    f"<pre><code>{highlight(code)}</code></pre></div>")
        if lang == "output":
            return (f'<div class="output"><div class="code-head"><span>output</span></div>'
                    f"<pre>{html.escape(code)}</pre></div>")
        return f'<div class="code plain"><pre><code>{html.escape(code)}</code></pre></div>'

    # ---- inline
    def inline(self, text: str, link_terms: bool = True) -> str:
        stash: list[str] = []

        def keep(fragment: str) -> str:
            stash.append(fragment)
            return f"\x00{len(stash) - 1}\x00"

        text = re.sub(r"`([^`]+)`", lambda m: keep(f"<code>{html.escape(m.group(1))}</code>"), text)
        text = html.escape(text, quote=False)
        text = re.sub(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", lambda m: keep(self.wiki_link(m.group(1), m.group(2))), text)
        text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: keep(self.plain_link(m.group(1), m.group(2))), text)
        if link_terms:
            text = self.link_glossary(text, keep)
        text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
        text = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", text)
        return re.sub(r"\x00(\d+)\x00", lambda m: stash[int(m.group(1))], text)

    @staticmethod
    def plain_link(label, href):
        """A [label](href) link. Only links that leave the site open in a new tab."""
        if href.startswith(("http://", "https://")):
            return f'<a href="{html.escape(href)}" target="_blank" rel="noopener">{label}</a>'
        return f'<a href="{html.escape(href)}">{label}</a>'

    def wiki_link(self, ref: str, label: str | None) -> str:
        # The surrounding text was already HTML-escaped, so turn "&amp;" back into "&"
        # before looking the name up (and before escaping it again for output).
        ref = html.unescape(ref)
        label = html.unescape(label) if label else label
        target = self.index.get(ref)
        if target is None:
            want(ref, self.entry)
            return f'<span class="missing" title="not written yet">{html.escape(label or ref)}</span>'
        # With no |label, show the name as written, so [[iterable]] reads "iterable" even though it
        # links to the page titled "Iterators". A file-style ref ([[builtins/list]], [[shallow-copy]])
        # shows the page's title instead.
        slug = target["id"].split("/")[-1]
        shown = target["title"] if "/" in ref or (ref.lower() == slug.lower() and "-" in ref) else ref
        text = html.escape(label) if label else f"<code>{html.escape(shown)}</code>"
        return (f'<a class="ref" href="{target["href"]}" data-id="{target["id"]}"'
                f' data-anchor="{target["anchor"]}">{text}</a>')

    def link_glossary(self, text: str, keep) -> str:
        """Link the first use of each glossary term on the page to its definition."""
        for term, target in self.glossary:
            if target["id"] == self.entry["id"] or target["id"] in self.linked_terms:
                continue
            pattern = re.compile(rf"(?<![\w\x00-]){re.escape(term)}(?![\w\x00-])", re.IGNORECASE)
            match = pattern.search(text)
            if match:
                self.linked_terms.add(target["id"])
                link = keep(f'<a class="gl" href="#/{target["id"]}" data-id="{target["id"]}">{match.group(0)}</a>')
                text = text[:match.start()] + link + text[match.end():]
        return text


# ------------------------------------------------------------------------ main

def load_entries(sections: list[dict]) -> list[dict]:
    known = {s["id"] for s in sections}
    entries = []
    for path in sorted(CONTENT.rglob("*.md")):
        rel = path.relative_to(ROOT).as_posix()
        section = path.parent.name
        if section not in known:
            errors.append(f"{rel}: folder '{section}' is not listed in content/sections.json")
            continue
        try:
            meta, body = parse_front_matter(path.read_text(encoding="utf-8"), rel)
        except ValueError as exc:
            errors.append(str(exc))
            continue
        missing = [key for key in REQUIRED if not meta.get(key)]
        if missing:
            errors.append(f"{rel}: missing {', '.join(missing)} in the front matter")
            continue
        status = meta.get("status", "draft")
        if status not in STATUSES:
            errors.append(f"{rel}: status must be one of {', '.join(STATUSES)}, not {status!r}")
            continue
        entries.append({
            "id": f"{section}/{path.stem}",
            "section": section,
            "slug": path.stem,
            "file": rel,
            "title": meta["title"],
            "summary": meta["summary"],
            "signature": meta.get("signature", ""),
            "aliases": meta.get("aliases", []),
            "related": meta.get("related", []),
            "status": status,
            "since": meta.get("since", ""),
            "parent": meta.get("parent", ""),  # errors: the class this exception inherits from
            "order": meta.get("order", ""),
            "_body": body,
            "anchors": find_anchors(body),
        })
    return entries


def build() -> int:
    sections = json.loads((CONTENT / "sections.json").read_text(encoding="utf-8"))
    entries = load_entries(sections)

    # Everything a [[link]] or `related:` item may use to point at an entry.
    index = RefIndex(entries)

    # Glossary terms, longest first so "iterable object" wins over "iterable".
    glossary = sorted(
        ((term, e) for e in entries if e["section"] == "glossary" for term in [e["title"], *e["aliases"]]),
        key=lambda pair: -len(pair[0]),
    )

    order = {s["id"]: n for n, s in enumerate(sections)}
    entries.sort(key=lambda e: (order[e["section"]], e["order"] or "~", e["title"].casefold().lstrip("_")))

    for entry in entries:
        entry["html"] = Renderer(entry, index, glossary).render(entry.pop("_body"))
        entry["signature_html"] = highlight(entry["signature"]) if entry["signature"] else ""
        related = []
        for ref in entry["related"]:
            target = index.get(ref)
            if target is None:
                want(ref, entry)
            related.append({"label": target["title"] if target else ref, "href": target["href"] if target else None})
        entry["related"] = related
        del entry["order"]

    if wanted:
        print(f"{len(wanted)} linked pages aren't written yet (listed under Wanted on the home page"
              f"{'' if VERBOSE else '; add -v to list them here'})")
        if VERBOSE:
            for ref, sources in sorted(wanted.items(), key=lambda kv: (-len(kv[1]), kv[0].lower())):
                print(f"  {ref:<16} linked from {', '.join(sorted(sources))}")
    for message in warnings:
        print(f"note: {message}")
    for message in errors:
        print(f"ERROR: {message}", file=sys.stderr)
    if errors:
        return 1

    OUT.parent.mkdir(exist_ok=True)
    data = {
        "built": datetime.now(timezone.utc).date().isoformat(),  # shown in the site footer
        "sections": sections,
        "entries": entries,
        "wanted": [{"ref": ref, "from": sorted(sources)}
                   for ref, sources in sorted(wanted.items(), key=lambda kv: (-len(kv[1]), kv[0].lower()))],
    }
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Wrote {len(entries)} entries to {OUT.relative_to(ROOT)}")
    stamp_assets()
    return 0


def stamp_assets() -> None:
    """Put a fingerprint of css/site.css and js/app.js into index.html's links to them.

    GitHub Pages lets browsers keep a copy of each file for 10 minutes. With the fingerprint in the
    link (site.css?v=3fa2c1d0), a new index.html asks for the new files by a new name, so it never
    gets paired with an old cached stylesheet or script.
    """
    page = ROOT / "index.html"
    text = page.read_text(encoding="utf-8")
    for asset in ("css/site.css", "js/app.js"):
        digest = hashlib.sha256((ROOT / asset).read_bytes()).hexdigest()[:8]
        text, n = re.subn(rf'"{re.escape(asset)}(\?v=\w+)?"', f'"{asset}?v={digest}"', text)
        if n != 1:
            raise SystemExit(f"index.html: expected one link to {asset}, found {n}")
    page.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    sys.exit(build())
