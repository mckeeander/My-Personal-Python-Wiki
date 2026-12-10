# py.wiki — My Personal Python Wiki

A personal study reference for Python: every keyword, built-in function, value type, data structure and error, the most useful standard-library modules, plus a glossary. I'm building it to learn Python the way building my Deadlock wiki taught me that game.

Every code example on the site is run by real Python before it's published, so what the wiki shows is what Python actually does.

See [PLAN.md](PLAN.md) for the full scope and phases.

## How it works

```
content/<section>/<name>.md   ← one file per entry (this is what you edit)
content/sections.json         ← the sections, their order and target counts
tools/build.py                ← turns content/ into data/entries.json
tools/check_examples.py       ← runs every example, checks the shown output
data/entries.json             ← generated; the site loads this
index.html, css/, js/         ← the site itself
```

A GitHub Action (`.github/workflows/build.yml`) runs both tools on every push. If an example's output is wrong, the run fails and GitHub emails you. Otherwise it commits the rebuilt `data/entries.json`, so editing a file right on github.com is enough.

## Writing an entry

Make a file such as `content/builtins/sorted.md`:

````markdown
---
title: sorted()
summary: Returns a new sorted list from the items of any iterable.
signature: sorted(iterable, /, *, key=None, reverse=False)
aliases: [sort a list]
related: [list, reversed(), min(), max()]
status: draft
since: 3.0
---
Some explanation. Mention a glossary term like iterable and it gets linked
automatically. Link another entry with [[list]] or [[list|custom text]].

```python
print(sorted([3, 1, 2]))
```

```output
[1, 2, 3]
```

## A heading

> **Note:** a callout box.
````

**Front matter fields**

| Field | Needed? | What it's for |
|---|---|---|
| `title` | yes | Shown as the page title and used for search and links |
| `summary` | yes | One line. Shown in lists, search and glossary hover cards |
| `signature` | no | How it's called, e.g. `zip(*iterables, strict=False)` |
| `aliases` | no | Other names that should find or link to this entry |
| `related` | no | Entries this one is close to. Not shown on the page (link them in the text instead), but unwritten ones are listed as "wanted" |
| `status` | no | `draft` (default), `reviewed` or `mastered`. Drives the progress bars |
| `since` | no | Python version it appeared in, shown as a badge |
| `order` | no | Sort key inside a section if alphabetical isn't right |

**Methods**

A heading like `### str.split()` (type, dot, name) becomes its own target: search finds it as "str method", `[[str.split()]]` links straight to it, and a page with 4 or more gets a "Methods on this page" jump list. The first paragraph under the heading is used as its summary.

**Escaping a pipe in a table:** write `\|` inside a cell, e.g. `` `a \| b` ``.

**Examples**

- Every ```` ```python ```` block runs on its own in a fresh Python.
- An ```` ```output ```` block right after it must match what the code prints.
- For errors, end the output with the error line (`KeyError: 'x'`). The `Traceback` line and indented lines are skipped when comparing.
- `...` inside an output line matches anything, e.g. `<zip object at 0x...>`.
- Write ```` ```python norun ```` for code that can't run unattended (`input()`, files, network).
- Write ```` ```python nobrowser ```` for code the checker runs but the in-browser runner can't (it starts processes, opens network connections, or needs a 64-bit computer).
- On the site, every runnable example has **run** and **edit** buttons. They run real Python 3.13 in the browser ([Pyodide](https://pyodide.org), downloaded on the first run) and say whether your run matches the shown output.

## My learning workflow

1. Claude drafts entries as `status: draft`.
2. I rewrite each one in my own words, change the examples, break them on purpose, then mark it `reviewed`.
3. `mastered` only when I could write the entry from memory.

Tools for the review step, all in the site:

- **Progress** (`#/progress`): the next page still in draft in each chapter, chapters I've started first.
- **Flashcards** (`#/cards/<page>`, or **▤ cards** on any page): the page cut into cards (summary, intro, then each `##`/`###` section, split the same way as the `.md` file). Example output stays hidden until tapped. **✓ looks good** marks a card checked (saved in the browser, and undone if the card's text changes). **✎ edit** opens that section's Markdown to rewrite, and **note** adds a comment. Both are saved as review notes.
- **Review notes** (**✎ review** on any page, then tap anything): notes are kept in the browser. The notes page copies them, all at once or one page at a time, to paste to Claude.

## Working locally

```bash
python3 tools/build.py            # rebuild (add -v to list unwritten links)
python3 tools/check_examples.py   # check every example (or pass one file)
python3 -m http.server            # then open http://localhost:8000
```

Opening `index.html` straight from disk won't work; browsers block loading the data file that way.

## Credits

- Fonts: [Open Sans](https://fonts.google.com/specimen/Open+Sans) and [Roboto Mono](https://fonts.google.com/specimen/Roboto+Mono) (SIL Open Font License), via Google Fonts.
- Facts are checked against the [Python documentation](https://docs.python.org/3/).
- Python is a trademark of the Python Software Foundation. This site is a personal project and isn't affiliated with or endorsed by the PSF.
