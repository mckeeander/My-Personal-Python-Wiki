# Python Wiki — Build Plan

A personal study reference for Python. The goal is to learn by building it, the same way the Deadlock wiki worked.

## 1. What goes in it (scope)

Counts are from Python 3.13's own `keyword` and `builtins` modules and the official docs.

| Section | What it covers | Entries |
|---|---|---|
| **Keywords** | 35 hard keywords (`if`, `for`, `def`, `yield`, ...) + 4 soft keywords (`match`, `case`, `_`, `type`) | ~39 |
| **Built-in functions** | `print`, `len`, `zip`, `sorted`, `enumerate`, ... (the docs list 71) | ~71 |
| **Built-in constants** | `True`, `False`, `None`, `Ellipsis`, `NotImplemented`, `__debug__` | ~6 |
| **Value types** | `int`, `float`, `complex`, `bool`, `str`, `bytes`, `bytearray`, `NoneType`, ... | ~10 pages |
| **Data structures** | `list`, `tuple`, `dict`, `set`, `frozenset`, `range` + key stdlib ones (`deque`, `Counter`, `defaultdict`, `namedtuple`, `dataclass`) | ~11 pages |
| **Type methods** | Every method on the above: `str` has 47, `set` 17, `list` 11, `dict` 11, ... | ~150 (as sections on the type pages) |
| **Operators** | Arithmetic, comparison, logical, bitwise, identity, membership, walrus, unpacking, slicing | ~40 (on ~8 pages) |
| **Flow & concepts** | if/elif/else, loops, `match`, comprehensions, functions, scope, closures, decorators, generators, classes, inheritance, context managers, iterators, async, imports, f-strings, truthiness, mutability | ~30 pages |
| **Errors** | Every built-in exception and warning, with the hierarchy tree, what triggers each and how to fix it | ~70 |
| **Dunder methods** | `__init__`, `__repr__`, `__eq__`, `__iter__`, `__enter__`, ... | ~80 (grouped on ~10 pages) |
| **Glossary** | Terms like *iterable*, *hashable*, *mutable*, *scope*, *duck typing*. The official glossary has ~150 terms. | ~150–200 |

**Core total: about 500 entries.** That is a little more than the Deadlock wiki's heroes, abilities and items put together. It's big, but it has a clear end.

### What's left out (on purpose)

- **The full standard library**: 192 public modules and thousands of functions. A wiki that tries to cover "everything" never finishes. Phase 4 picks about 15 modules you'll actually use.
- **Third-party libraries** (pandas, numpy). These could come later as their own section, since they fit your DSC coursework.

## 2. How it's built

Same pattern as the Deadlock wiki: a static site on GitHub Pages, with data files and Python tools run by a GitHub Action. One change: **the content lives in small Markdown files, not one big HTML file.** You'll be editing for a long time, and editing code examples inside an 800 KB `index.html` or inside JSON strings is painful.

```
index.html              ← the app shell (layout, search, routing, theme)
css/  js/               ← styles and page logic
content/
  keywords/for.md       ← one file per entry
  builtins/zip.md
  errors/KeyError.md
  glossary/iterable.md
  ...
data/entries.json       ← generated: every entry, for search and rendering
tools/
  build.py              ← reads content/*.md → writes data/entries.json
  check_examples.py     ← runs every code example, checks the output shown is real
.github/workflows/build.yml
```

### One entry file

~~~markdown
---
title: zip()
category: builtins
signature: zip(*iterables, strict=False)
related: [enumerate, map, itertools.zip_longest]
glossary: [iterable, iterator, lazy]
status: draft          # draft → reviewed → mastered
---
Pairs up items from several iterables, one from each, until the shortest runs out.

```python
names = ["Ana", "Ben"]
ages = [31, 27]
print(list(zip(names, ages)))
# → [('Ana', 31), ('Ben', 27)]
```

## Gotchas
- `zip` is lazy: it gives you an iterator, not a list.
~~~

### Features

1. **Search everything** from one box: keywords, functions, errors, glossary.
2. **Glossary links**: glossary terms in any entry are underlined, with a hover card (like the Deadlock glossary mentions).
3. **Run examples in the browser** with Pyodide (real Python compiled to WebAssembly). You can edit an example and press Run. This is probably the most useful learning feature.
4. **Examples are checked**: `check_examples.py` runs every example with real Python on each push. If an example's shown output is wrong, the build fails. You can never learn something wrong from your own wiki.
5. **Progress tracker**: each entry's `status` (draft / reviewed / mastered) feeds a progress page, e.g. "Built-ins: 23/71 mastered."
6. **Error hierarchy tree**: an interactive view of `BaseException → Exception → LookupError → KeyError`.

## 3. Phases

| Phase | Deliverable | Rough size |
|---|---|---|
| **0. Skeleton** ✅ | Theme, index page, search, entry rendering, build script, Action. **Turn on Pages here.** | done |
| **1. Foundations** ✅ | All 39 keywords, 9 value types, 11 data structures, 47 glossary terms | done |
| **2. Built-ins** ✅ | All 71 built-in functions, 117 type methods (each searchable), 8 operator pages | done |
| **3. Errors & concepts** ✅ | All 68 public exceptions and warnings + family tree, 30 flow & concept pages, 11 dunder pages (61 methods and attributes with their own anchors, plus tables of the rest) | done |
| **4. Practical stdlib** ✅ | 15 module pages (`collections`, `itertools`, `functools`, `pathlib`, `re`, `json`, `datetime`, `math`, `random`, `os`, `sys`, `typing`, `dataclasses`, `enum`, `csv`) with 116 functions and classes, each searchable | done |
| **5. Extras** | ✅ Pyodide runner (run and edit every example in the browser) · ✅ progress page (what to review next in each chapter) · ✅ flashcards: review and rewrite any page one section at a time | done |

## 4. How to get the most learning out of it

If Claude writes all 500 entries and you only read them, you'll learn about as much as reading the docs. The Deadlock wiki taught you so much because you decided what went in and argued about it. So:

- Claude drafts entries as `status: draft`.
- You go through each one: rewrite the explanation in your own words, change the example, break it on purpose, then mark it `reviewed`.
- Mark `mastered` only when you could write the entry from memory.
- Read `tools/build.py` and `check_examples.py` too. They're real Python, and the site's own tooling is something to learn from.

## 5. Open questions

- **Theme:** done. Loosely after Human Sort (dark editor look, soft glows), but green. Open Sans for text, Roboto Mono for code.
- **Python version:** target 3.13 (what this environment runs), and note newer features (3.14+) with version badges.
