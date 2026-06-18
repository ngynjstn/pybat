# PyBat

A CodingBat-style Python practice site that's built to make learning **stick** — with spaced repetition, concept mastery tracking, and reveal-on-solve explanations. It runs entirely in your browser: Python executes via [Pyodide](https://pyodide.org) (WebAssembly CPython), so there's no backend, no account, and no install.

![PyBat home](.dist/v3-home-dark.png)

## Why it's different from CodingBat

CodingBat gives you one pass/fail moment and then the problem disappears. PyBat is designed around how memory actually works:

- **Spaced review** — every problem you solve is scheduled to return in a **Review** queue after 1 → 3 → 7 → 16 → 35 days (a Leitner system). Re-solving from memory over spaced intervals is the most reliable way to retain knowledge.
- **Concept mastery** — every problem is tagged with the Python concepts it exercises; the **Mastery** page shows what you've got down and what needs work, weakest first.
- **Solution + "why"** — after you solve a problem (or run it 3 times), you can reveal an idiomatic reference solution with a short explanation of *why* it works.

## Problem categories (69 problems)

| Set | Focus |
|-----|-------|
| Warmup-1 / Warmup-2 | Fundamentals, no-loop → looped |
| String-1 / String-2 | String manipulation |
| List-1 / List-2 | List manipulation |
| Logic-1 / Logic-2 | Boolean logic & conditionals |
| **AI-1 / AI-2** | Generative-AI building blocks: tokens, chunking, prompts, embeddings, retrieval scoring, ranking, context packing, citations — a RAG pipeline piece by piece |
| **Debug-1 / Debug-2** | The editor preloads *broken* code with a bug report; you find and fix the real bug — from classic Python pitfalls to production-style incidents |

## Running it

It's all static files. Either:

- **Double-click `start.bat`** (Windows) — starts a local server on http://localhost:8000 and opens your browser. `start.ps1` is the PowerShell equivalent.
- Or serve the folder with anything: `python -m http.server 8000`
- Or just open `index.html` directly (works too).

> An internet connection is needed the first time so the editor, 3D background, and Python runtime load from their CDNs.

## Tech

- Vanilla HTML/CSS/JS — no build step, no framework.
- [CodeMirror 5](https://codemirror.net/5/) for the syntax-highlighted editor.
- [Pyodide](https://pyodide.org) for in-browser Python.
- [three.js](https://threejs.org) for the ambient hero background and the solve celebration.
- Progress is stored in `localStorage` (per browser).

## Tests

The problem bank is machine-verified. `/.dist/validate.py` runs every shipped reference solution against its test table (253 cases) and confirms every debug starter actually fails (so there's a real bug to fix):

```bash
cd .dist
node export.js      # export problems.js -> problems.json
python validate.py
```

A headless end-to-end smoke test (Playwright) lives alongside it in `.dist/check.js`.
