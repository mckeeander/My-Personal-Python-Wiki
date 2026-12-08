# Notes for Claude

- This is a learning project: the owner is learning Python by building this wiki. Explain *why* in entries, keep examples small, and write new entries as `status: draft`. Never change an entry's status to `reviewed` or `mastered` yourself, and don't rewrite text the owner has marked `reviewed`/`mastered` without asking.
- Entry format and example rules are in README.md. After editing content, run `python3 tools/build.py` and `python3 tools/check_examples.py`; both must pass, and commit the rebuilt `data/entries.json`.
- Target Python 3.13 (what CI runs). Mark newer features with `since:`.
- Tools are standard-library only; keep it that way. The site has no build step beyond `tools/build.py` and no JS dependencies. The one exception: the in-browser example runner (`js/runner-worker.js`) loads Pyodide from the jsDelivr CDN, only when someone presses run. Keep its version on Python 3.13.
- Theme colours live in `:root` in `css/site.css`.
- After editing `css/site.css` or `js/app.js`, run `python3 tools/build.py` too: it puts their fingerprints in `index.html` (`?v=...`) so browsers fetch the new files instead of a cached copy. Commit `index.html` with them.

## Git

- After every finished round of edits, commit and push to the session branch **and** to `main` (the live site is served from `main`). No need to ask first.
