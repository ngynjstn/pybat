// PyBat v2 — app module.
// Hash routing, spaced-repetition progress, CodeMirror editor, Pyodide runner,
// review & mastery views, gated solution reveal, three.js hero + celebration, theming.
// All heavy deps (CodeMirror, three.js) load dynamically and degrade gracefully.

// PROBLEM_SETS and HOME_ROWS are declared as globals by problems.js (loaded first).
const main = document.getElementById("main");
const heroEl = document.getElementById("hero");

// ---------- storage ----------
const STORE = { progress: "pybat.progress", code: "pybat.code.", theme: "pybat.theme" };
const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 16, 35]; // days, indexed by Leitner box (1..5)

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORE.progress)) || {};
  } catch {
    return {};
  }
}
function saveProgress(p) {
  localStorage.setItem(STORE.progress, JSON.stringify(p));
}
function migrateOldSolved() {
  const old = localStorage.getItem("pybat.solved");
  if (!old) return;
  try {
    const solved = JSON.parse(old);
    const prog = loadProgress();
    const now = Date.now();
    for (const key of Object.keys(solved)) {
      if (!prog[key]) prog[key] = { solved: true, attempts: 1, box: 1, dueAt: now, solvedAt: now };
    }
    saveProgress(prog);
  } catch {
    /* ignore */
  }
  localStorage.removeItem("pybat.solved");
}

function keyFor(set, prob) {
  return set.id + "/" + prob.id;
}
function recordOf(key) {
  return loadProgress()[key] || null;
}
function isDue(rec) {
  return !!(rec && rec.solved && rec.dueAt <= Date.now());
}
function dueCount() {
  const p = loadProgress();
  return Object.keys(p).filter((k) => isDue(p[k])).length;
}
function solvedCount() {
  const p = loadProgress();
  return Object.keys(p).filter((k) => p[k].solved).length;
}
function totalProblems() {
  return PROBLEM_SETS.reduce((n, s) => n + s.problems.length, 0);
}

// Apply a run result and update the spaced-repetition schedule.
function recordResult(key, passed) {
  const prog = loadProgress();
  const now = Date.now();
  const rec = prog[key] || { solved: false, attempts: 0, box: 0, dueAt: 0, solvedAt: 0 };
  const wasDue = isDue(rec);
  rec.attempts += 1;

  if (passed) {
    if (!rec.solved) {
      rec.solved = true;
      rec.solvedAt = now;
      rec.box = 1;
      rec.dueAt = now + INTERVALS[1] * DAY;
    } else if (wasDue) {
      rec.box = Math.min(rec.box + 1, 5);
      rec.dueAt = now + INTERVALS[rec.box] * DAY;
    }
    // already solved & not due -> leave the existing future schedule untouched
  } else if (rec.solved && wasDue) {
    rec.box = 1; // relearn
    rec.dueAt = now + INTERVALS[1] * DAY;
  }

  prog[key] = rec;
  saveProgress(prog);
  return { firstSolve: passed && rec.solvedAt === now, wasDue };
}

// ---------- small helpers ----------
function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
// Escape, then render `inline code` spans and \n as <br>.
function richText(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\n/g, "<br>");
}
function getSet(id) {
  return PROBLEM_SETS.find((s) => s.id === id);
}
function getProblem(set, id) {
  return set ? set.problems.find((p) => p.id === id) : null;
}
function relDue(rec) {
  const diff = rec.dueAt - Date.now();
  if (diff <= 0) return "due now";
  const days = Math.ceil(diff / DAY);
  return days === 1 ? "due in 1 day" : "due in " + days + " days";
}

// ---------- theme ----------
const themeToggle = document.getElementById("theme-toggle");
function currentTheme() {
  return document.documentElement.getAttribute("data-theme") || "dark";
}
function setTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem(STORE.theme, t);
  themeToggle.textContent = t === "dark" ? "🌙" : "☀️";
  if (activeEditor && activeEditor.setTheme) activeEditor.setTheme(t);
  if (heroCtrl && heroCtrl.setTheme) heroCtrl.setTheme(t);
}
themeToggle.addEventListener("click", () => setTheme(currentTheme() === "dark" ? "light" : "dark"));

// ---------- CodeMirror 5 (browser global, graceful) ----------
function cmTheme(t) {
  return t === "dark" ? "material-darker" : "default";
}

// Returns an editor handle. Falls back to a textarea if CodeMirror didn't load.
function makeEditor(parent, doc, opts = {}) {
  const { readOnly = false, onChange = null } = opts;
  if (typeof CodeMirror === "undefined") {
    return makeFallbackEditor(parent, doc, { readOnly, onChange });
  }
  const cm = CodeMirror(parent, {
    value: doc,
    mode: "python",
    lineNumbers: true,
    indentUnit: 4,
    smartIndent: true,
    matchBrackets: true,
    theme: cmTheme(currentTheme()),
    readOnly: readOnly ? "nocursor" : false,
    viewportMargin: readOnly ? Infinity : 12,
    extraKeys: {
      Tab: (c) => (c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection("    ")),
      "Shift-Tab": (c) => c.indentSelection("subtract"),
    },
  });
  if (readOnly) cm.setSize(null, "auto");
  else cm.setSize("100%", 320);
  if (onChange) cm.on("change", () => onChange(cm.getValue()));
  // CM5 mis-measures when created inside an element that just got innerHTML'd; refresh next tick.
  setTimeout(() => cm.refresh(), 0);
  return {
    getValue: () => cm.getValue(),
    setValue: (v) => cm.setValue(v),
    setTheme: (t) => cm.setOption("theme", cmTheme(t)),
    destroy: () => {
      const w = cm.getWrapperElement();
      if (w && w.parentNode) w.parentNode.removeChild(w);
    },
  };
}

// Plain-textarea fallback with the v1 auto-indent behavior.
function makeFallbackEditor(parent, doc, opts = {}) {
  const { readOnly = false, onChange = null } = opts;
  const ta = document.createElement("textarea");
  ta.className = "code-fallback";
  ta.spellcheck = false;
  ta.value = doc;
  if (readOnly) ta.readOnly = true;
  parent.appendChild(ta);
  if (onChange) ta.addEventListener("input", () => onChange(ta.value));

  if (!readOnly) {
    ta.addEventListener("keydown", (e) => {
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      if (e.key === "Tab") {
        e.preventDefault();
        if (e.shiftKey) {
          const ls = ta.value.lastIndexOf("\n", start - 1) + 1;
          const removed = Math.min((ta.value.slice(ls).match(/^ */) || [""])[0].length, 4);
          if (removed) {
            ta.value = ta.value.slice(0, ls) + ta.value.slice(ls + removed);
            ta.selectionStart = ta.selectionEnd = Math.max(ls, start - removed);
          }
        } else {
          ta.value = ta.value.slice(0, start) + "    " + ta.value.slice(end);
          ta.selectionStart = ta.selectionEnd = start + 4;
        }
        if (onChange) onChange(ta.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const ls = ta.value.lastIndexOf("\n", start - 1) + 1;
        const line = ta.value.slice(ls, start);
        let indent = (line.match(/^ */) || [""])[0];
        if (line.trimEnd().endsWith(":")) indent += "    ";
        const ins = "\n" + indent;
        ta.value = ta.value.slice(0, start) + ins + ta.value.slice(end);
        ta.selectionStart = ta.selectionEnd = start + ins.length;
        if (onChange) onChange(ta.value);
      }
    });
  }
  return {
    getValue: () => ta.value,
    setValue: (v) => {
      ta.value = v;
    },
    setTheme: () => {},
    destroy: () => ta.remove(),
  };
}

let activeEditor = null; // the editable problem editor

// ---------- Pyodide runner ----------
let pyodidePromise = null;
const RUNNER_PY = `
import json, traceback

def __pybat_run(payload_json):
    payload = json.loads(payload_json)
    code = payload["code"]
    tests = payload["tests"]
    env = {"__name__": "__main__"}
    out = {"compileError": None, "results": []}
    try:
        exec(code, env)
    except Exception:
        out["compileError"] = traceback.format_exc(limit=3)
        return json.dumps(out)
    for call, expected in tests:
        r = {"call": call, "expected": expected, "got": "", "ok": False, "error": None}
        try:
            exp_val = eval(expected, {})
            r["expected"] = repr(exp_val)
        except Exception:
            r["error"] = "internal error evaluating expected value"
            out["results"].append(r)
            continue
        try:
            got_val = eval(call, env)
            r["got"] = repr(got_val)
            if isinstance(got_val, bool) != isinstance(exp_val, bool):
                r["ok"] = False
            elif isinstance(exp_val, float) or isinstance(got_val, float):
                try:
                    r["ok"] = abs(got_val - exp_val) < 1e-6
                except TypeError:
                    r["ok"] = False
            else:
                r["ok"] = got_val == exp_val
        except Exception as e:
            r["error"] = "".join(traceback.format_exception_only(type(e), e)).strip()
            r["got"] = r["error"]
        out["results"].append(r)
    return json.dumps(out)
`;

function ensurePyodide(statusEl) {
  if (!pyodidePromise) {
    if (statusEl) statusEl.textContent = "loading Python (first run only, ~10s)…";
    pyodidePromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
      script.onload = () => {
        loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/" })
          .then((py) => {
            py.runPython(RUNNER_PY);
            resolve(py);
          })
          .catch(reject);
      };
      script.onerror = () => reject(new Error("Could not load Pyodide from the CDN. Check your connection."));
      document.head.appendChild(script);
    });
    pyodidePromise.catch(() => {
      pyodidePromise = null;
    });
  }
  return pyodidePromise;
}

async function runTests(code, tests, statusEl) {
  const py = await ensurePyodide(statusEl);
  if (statusEl) statusEl.textContent = "running tests…";
  const payload = JSON.stringify({ code, tests });
  return JSON.parse(py.runPython("__pybat_run(" + JSON.stringify(payload) + ")"));
}

// ============================================================ views
function setActiveNav(route) {
  document.querySelectorAll("#topbar-right .navlink").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
}
function showHero(show) {
  heroEl.classList.toggle("hidden", !show);
  if (show) heroCtrl && heroCtrl.start();
  else heroCtrl && heroCtrl.stop();
}
function updateChrome() {
  animateCount(document.getElementById("solved-count"), solvedCount(), totalProblems());
  const n = dueCount();
  const nav = document.getElementById("nav-review");
  nav.innerHTML = "Review" + (n > 0 ? ' <span class="badge">' + n + "</span>" : "");
}

// Count-up tween for the "solved X / Y" pill.
function animateCount(el, to, total) {
  const from = parseInt(el.dataset.v || "0", 10);
  el.dataset.v = String(to);
  if (from === to) {
    el.textContent = to + " / " + total;
    return;
  }
  const start = performance.now();
  const dur = 600;
  function step(now) {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    const v = Math.round(from + (to - from) * eased);
    el.textContent = v + " / " + total;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Cursor-spotlight: set --mx/--my on whichever card/row the pointer is over.
document.addEventListener("pointermove", (e) => {
  const el = e.target.closest && e.target.closest(".cat-card, .prob-row");
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", e.clientX - r.left + "px");
  el.style.setProperty("--my", e.clientY - r.top + "px");
});

function starsFor(set, prog) {
  const done = set.problems.filter((p) => prog[keyFor(set, p)] && prog[keyFor(set, p)].solved).length;
  const frac = done / set.problems.length;
  const lit = frac === 0 ? 0 : Math.max(1, Math.round(frac * 4));
  let html = "";
  for (let i = 0; i < 4; i++) html += '<span class="' + (i < lit ? "star-on" : "star-off") + '">★</span>';
  return html;
}

function renderHome() {
  showHero(true);
  setActiveNav("home");
  const prog = loadProgress();
  let html = '<div class="view">';
  const labels = { warmup1: "Fundamentals", logic1: "Logic & strings", ai1: "Generative AI", debug1: "Debugging" };
  for (const row of HOME_ROWS) {
    if (labels[row[0]]) html += '<div class="section-label">' + labels[row[0]] + "</div>";
    html += '<div class="card-grid">';
    for (const setId of row) {
      const set = getSet(setId);
      const done = set.problems.filter((p) => prog[keyFor(set, p)] && prog[keyFor(set, p)].solved).length;
      const pct = Math.round((done / set.problems.length) * 100);
      const isAI = set.id.startsWith("ai");
      const isDebug = !!set.debug;
      html +=
        '<a class="cat-card" href="#/' + set.id + '">' +
        '<div class="cat-head"><span class="cat-title">' + esc(set.name) +
        (isAI ? '<span class="tag">AI</span>' : "") +
        (isDebug ? '<span class="tag">debug</span>' : "") +
        '</span><span class="stars">' + starsFor(set, prog) + "</span></div>" +
        '<div class="cat-blurb">' + esc(set.blurb) + "</div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="cat-count">' + done + " / " + set.problems.length + " solved</div>" +
        "</a>";
    }
    html += "</div>";
  }
  html += "</div>";
  main.innerHTML = html;
}

function renderSet(setId) {
  const set = getSet(setId);
  if (!set) return renderNotFound();
  showHero(false);
  setActiveNav("home");
  const prog = loadProgress();
  let html =
    '<div class="view"><div class="breadcrumb"><a href="#/">Practice</a> › ' + esc(set.name) + "</div>" +
    '<div class="cat-header">' + esc(set.name) + "</div>" +
    '<div class="cat-desc">' + esc(set.blurb) + "</div>" +
    '<div class="prob-list">';
  for (const p of set.problems) {
    const rec = prog[keyFor(set, p)];
    let dot = '<span class="status-dot todo">○</span>';
    if (rec && rec.solved) dot = isDue(rec) ? '<span class="status-dot due" title="due for review">↻</span>' : '<span class="status-dot done">✓</span>';
    html +=
      '<a class="prob-row" href="#/' + set.id + "/" + p.id + '">' +
      dot +
      '<span class="pname">' + esc(p.id) + "</span>" +
      '<span class="pconcepts">' + esc(p.concepts.join(" · ")) + "</span>" +
      "</a>";
  }
  html += "</div></div>";
  main.innerHTML = html;
}

function exampleLines(prob) {
  return prob.tests
    .slice(0, 3)
    .map(([call, expected]) => call + " → " + expected)
    .join("\n");
}

async function renderProblem(setId, probId) {
  const set = getSet(setId);
  const prob = getProblem(set, probId);
  if (!prob) return renderNotFound();
  showHero(false);
  setActiveNav("home");

  const key = keyFor(set, prob);
  const codeKey = STORE.code + key;
  const draft = localStorage.getItem(codeKey);
  const idx = set.problems.indexOf(prob);
  const next = set.problems[idx + 1];
  const rec = recordOf(key);

  let metaHtml = prob.concepts.map((c) => '<span class="concept-chip">' + esc(c) + "</span>").join("");
  if (rec && rec.solved) metaHtml += '<span class="concept-chip" style="color:var(--accent)">★ solved · ' + esc(relDue(rec)) + "</span>";

  main.innerHTML =
    '<div class="view">' +
    '<div class="breadcrumb"><a href="#/">Practice</a> › <a href="#/' + set.id + '">' + esc(set.name) + "</a> › " + esc(prob.id) + "</div>" +
    '<div class="prob-title">' + esc(prob.id) + "</div>" +
    '<div class="prob-meta">' + metaHtml + "</div>" +
    '<div class="prob-statement">' + richText(prob.desc) + "</div>" +
    '<div class="examples">' + esc(exampleLines(prob)) + "</div>" +
    '<div class="editor-shell" id="editor-mount"></div>' +
    '<div class="run-row">' +
    '<button id="go-btn" class="btn btn-primary">▶ Run tests</button>' +
    '<button id="reset-btn" class="btn btn-ghost">reset code</button>' +
    '<span class="runner-status" id="runner-status"></span>' +
    "</div>" +
    '<div id="results"></div>' +
    '<details class="solution-block" id="solution-block"></details>' +
    (next ? '<div class="next-link">Next → <a href="#/' + set.id + "/" + next.id + '">' + esc(next.id) + "</a></div>" : "") +
    "</div>";

  // editor
  const mount = document.getElementById("editor-mount");
  const initial = draft != null ? draft : prob.starter;
  const onChange = (v) => localStorage.setItem(codeKey, v);
  if (activeEditor) {
    activeEditor.destroy();
    activeEditor = null;
  }
  activeEditor = makeEditor(mount, initial, { onChange });

  const goBtn = document.getElementById("go-btn");
  const resetBtn = document.getElementById("reset-btn");
  const statusEl = document.getElementById("runner-status");
  const resultsEl = document.getElementById("results");

  resetBtn.addEventListener("click", () => {
    activeEditor.setValue(prob.starter);
    localStorage.removeItem(codeKey);
    resultsEl.innerHTML = "";
  });

  goBtn.addEventListener("click", async () => {
    goBtn.disabled = true;
    try {
      const out = await runTests(activeEditor.getValue(), prob.tests, statusEl);
      statusEl.textContent = "";
      renderResults(resultsEl, out, key, prob);
    } catch (err) {
      statusEl.textContent = "";
      resultsEl.innerHTML = '<div class="error-box">' + esc(err.message || String(err)) + "</div>";
    } finally {
      goBtn.disabled = false;
    }
  });

  renderSolutionBlock(prob, key);
}

function renderResults(el, out, key, prob) {
  if (out.compileError) {
    el.innerHTML =
      '<div class="banner fail">✕ Your code did not run</div>' +
      '<div class="error-box">' + esc(out.compileError) + "</div>";
    recordResult(key, false);
    updateChrome();
    renderSolutionBlock(prob, key);
    return;
  }
  const allPass = out.results.length > 0 && out.results.every((r) => r.ok);
  let html = allPass
    ? '<div class="banner pass">✓ All tests passed!</div>'
    : '<div class="banner fail">✕ ' + out.results.filter((r) => !r.ok).length + " of " + out.results.length + " failed</div>";
  html += '<table class="results-table"><thead><tr><th>Call</th><th>Expected</th><th>Got</th><th></th></tr></thead><tbody>';
  for (const r of out.results) {
    html +=
      '<tr class="' + (r.ok ? "row-pass" : "row-fail") + '">' +
      "<td>" + esc(r.call) + "</td><td>" + esc(r.expected) + "</td><td>" + esc(r.got) + "</td>" +
      '<td class="mark ' + (r.ok ? "ok" : "no") + '">' + (r.ok ? "✓" : "✕") + "</td></tr>";
  }
  html += "</tbody></table>";
  el.innerHTML = html;

  const info = recordResult(key, allPass);
  updateChrome();
  renderSolutionBlock(prob, key);
  if (info.firstSolve) celebrate();
}

function renderSolutionBlock(prob, key) {
  const block = document.getElementById("solution-block");
  if (!block) return;
  const rec = recordOf(key);
  const unlocked = rec && (rec.solved || rec.attempts >= 3);
  if (!unlocked) {
    block.open = false;
    block.setAttribute("aria-disabled", "true");
    const left = rec ? Math.max(0, 3 - rec.attempts) : 3;
    block.innerHTML =
      "<summary>🔒 Show solution</summary>" +
      '<div class="solution-locked-note">Solve it, or run it ' + left + " more time" + (left === 1 ? "" : "s") + ", to unlock the reference solution and explanation.</div>";
    block.ontoggle = (e) => {
      if (block.open) block.open = false; // keep locked
    };
    return;
  }
  block.removeAttribute("aria-disabled");
  block.ontoggle = null;
  block.innerHTML =
    "<summary>💡 Show solution &amp; why it works</summary>" +
    '<div class="solution-code" id="solution-code"></div>' +
    '<div class="solution-why">' + richText(prob.explanation) + "</div>";
  const codeMount = document.getElementById("solution-code");
  let built = false;
  block.ontoggle = () => {
    if (block.open && !built) {
      built = true;
      makeEditor(codeMount, prob.solution, { readOnly: true });
    }
  };
}

function renderReview() {
  showHero(false);
  setActiveNav("review");
  const prog = loadProgress();
  const due = [];
  for (const set of PROBLEM_SETS) {
    for (const p of set.problems) {
      const rec = prog[keyFor(set, p)];
      if (isDue(rec)) due.push({ set, p, rec });
    }
  }
  due.sort((a, b) => a.rec.dueAt - b.rec.dueAt);

  let html =
    '<div class="view"><div class="breadcrumb">Review queue</div>' +
    '<div class="cat-header">Spaced review</div>' +
    '<div class="cat-desc">Re-solving from memory after a delay is what makes it stick. Each success pushes the next review further out (1 → 3 → 7 → 16 → 35 days).</div>';
  if (due.length === 0) {
    const total = solvedCount();
    html +=
      '<p class="empty-note">' +
      (total === 0
        ? "Nothing to review yet — solve a few problems first."
        : "🎉 All caught up! Nothing is due right now. Come back as items mature.") +
      "</p>";
  } else {
    html += '<div class="prob-list">';
    for (const { set, p } of due) {
      html +=
        '<a class="prob-row" href="#/' + set.id + "/" + p.id + '">' +
        '<span class="status-dot due">↻</span>' +
        '<span class="pname">' + esc(p.id) + "</span>" +
        '<span class="pconcepts">' + esc(set.name) + " · " + esc(p.concepts.join(" · ")) + "</span>" +
        "</a>";
    }
    html += "</div>";
  }
  html += "</div>";
  main.innerHTML = html;
}

function renderMastery() {
  showHero(false);
  setActiveNav("mastery");
  const prog = loadProgress();
  const concepts = {}; // name -> {total, solved}
  for (const set of PROBLEM_SETS) {
    for (const p of set.problems) {
      const solved = !!(prog[keyFor(set, p)] && prog[keyFor(set, p)].solved);
      for (const c of p.concepts) {
        if (!concepts[c]) concepts[c] = { total: 0, solved: 0 };
        concepts[c].total += 1;
        if (solved) concepts[c].solved += 1;
      }
    }
  }
  const rows = Object.entries(concepts).sort((a, b) => {
    const fa = a[1].solved / a[1].total;
    const fb = b[1].solved / b[1].total;
    if (fa !== fb) return fa - fb; // weakest first
    return a[0].localeCompare(b[0]);
  });

  let html =
    '<div class="view"><div class="breadcrumb">Mastery</div>' +
    '<div class="cat-header">Concept mastery</div>' +
    '<div class="cat-desc">Every problem is tagged with the Python concepts it exercises. This is what you actually know — weakest concepts first.</div>' +
    '<div class="mastery-grid">';
  for (const [name, { total, solved }] of rows) {
    const pct = Math.round((solved / total) * 100);
    html +=
      '<div class="mastery-row' + (solved === total ? " mastered" : "") + '">' +
      '<span class="mname">' + esc(name) + (solved === total ? " ✓" : "") + "</span>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<span class="mcount">' + solved + "/" + total + "</span>" +
      "</div>";
  }
  html += "</div></div>";
  main.innerHTML = html;
}

function renderHelp() {
  showHero(false);
  setActiveNav("help");
  main.innerHTML =
    '<div class="view page-prose"><div class="breadcrumb">Help</div>' +
    "<h2>How PyBat works</h2>" +
    "<p>Each problem asks you to write — or fix — one Python function. Type in the editor and press <b>Run tests</b>; your function runs against the test table right in your browser and each row turns green or red. The first run downloads the Python runtime (Pyodide), which takes a few seconds and needs a connection; after that it's instant.</p>" +
    "<h2>Why this one sticks</h2>" +
    "<ul>" +
    "<li><b>Spaced review.</b> When you solve a problem it's scheduled to come back in the <a href='#/review'>Review</a> queue after 1 day, then 3, 7, 16, 35 — each time you re-solve it from memory. Retrieval practice over spaced intervals is the most reliable way to make knowledge durable.</li>" +
    "<li><b>Concept mastery.</b> Every problem is tagged with the concepts it teaches; the <a href='#/mastery'>Mastery</a> page shows which you've got down and which need work.</li>" +
    "<li><b>Solution &amp; why.</b> After you solve a problem (or run it 3 times), you can reveal an idiomatic reference solution with a short explanation of <i>why</i> it works — so you learn the clean approach, not just a passing one.</li>" +
    "</ul>" +
    "<h2>Categories</h2>" +
    "<p><b>Fundamentals / Logic / Strings / Lists</b> — classic basics, no-loop to single-loop. <b>AI-1 / AI-2</b> — the building blocks of generative-AI apps: tokens, chunking, prompts, embeddings, retrieval scoring, ranking, context packing, citations (a RAG pipeline, piece by piece). <b>Debug-1 / Debug-2</b> — the editor preloads <i>broken</i> code with a bug report; you find and fix the real bug, from classic Python pitfalls to production-style incidents.</p>" +
    "<h2>Tips</h2>" +
    "<ul><li>Progress and code drafts are saved in this browser only.</li>" +
    "<li>Toggle dark/light with the 🌙 button. Editor: <code>Tab</code>/<code>Shift+Tab</code> indent, <code>Enter</code> auto-indents.</li>" +
    "<li>Avoid infinite loops — Python runs on this page, so a runaway loop means refreshing the tab.</li></ul>" +
    "</div>";
}

function renderDone() {
  showHero(false);
  setActiveNav("");
  const prog = loadProgress();
  let html = '<div class="view"><div class="breadcrumb">Solved</div><div class="cat-header">Solved problems</div><div class="prob-list">';
  let any = false;
  for (const set of PROBLEM_SETS) {
    for (const p of set.problems) {
      const rec = prog[keyFor(set, p)];
      if (rec && rec.solved) {
        any = true;
        html +=
          '<a class="prob-row" href="#/' + set.id + "/" + p.id + '"><span class="status-dot done">✓</span>' +
          '<span class="pname">' + esc(p.id) + "</span>" +
          '<span class="pconcepts">' + esc(set.name) + " · " + esc(relDue(rec)) + "</span></a>";
      }
    }
  }
  html += "</div>";
  if (!any) html += "<p class='empty-note'>Nothing solved yet. Pick a category on the <a href='#/'>Practice</a> page.</p>";
  html += "</div>";
  main.innerHTML = html;
}

function renderNotFound() {
  showHero(false);
  main.innerHTML = '<div class="view"><p>Page not found. <a href="#/">Back to Practice</a>.</p></div>';
}

// ============================================================ three.js hero + celebration
let heroCtrl = null;
function initHero() {
  const canvas = document.getElementById("hero-canvas");
  if (!canvas || typeof THREE === "undefined") return; // no 3D — background still shows
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 2, 0.1, 100);
  camera.position.z = 14;

  const COUNT = 460;
  const positions = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 40;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 24;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ size: 0.13, transparent: true, opacity: 0.8 });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  function setColor(t) {
    mat.color = new THREE.Color(t === "dark" ? 0x8b5cf6 : 0x6366f1);
  }
  setColor(currentTheme());

  function resize() {
    const w = canvas.clientWidth || canvas.parentElement.clientWidth;
    const h = canvas.clientHeight || 188;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  let raf = null;
  let running = false;
  function frame() {
    points.rotation.y += 0.0009;
    points.rotation.x += 0.0004;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  heroCtrl = {
    start() {
      if (!running) {
        running = true;
        resize();
        frame();
      }
    },
    stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    },
    setTheme: setColor,
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) heroCtrl.stop();
    else if (!heroEl.classList.contains("hidden")) heroCtrl.start();
  });
  if (!heroEl.classList.contains("hidden")) heroCtrl.start();
}

function celebrate() {
  if (typeof THREE === "undefined") return;
  const canvas = document.createElement("canvas");
  canvas.id = "celebrate-canvas";
  document.body.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 18;

  const N = 240;
  const pos = new Float32Array(N * 3);
  const vel = [];
  const palette = [0x8b5cf6, 0x6366f1, 0x22c55e, 0xf5b50a, 0xec4899];
  const colors = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = 0;
    pos[i * 3 + 1] = 0;
    pos[i * 3 + 2] = 0;
    const ang = Math.random() * Math.PI * 2;
    const sp = 4 + Math.random() * 9;
    vel.push([Math.cos(ang) * sp, Math.sin(ang) * sp + 3, (Math.random() - 0.5) * 6]);
    const c = new THREE.Color(palette[i % palette.length]);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({ size: 0.45, vertexColors: true, transparent: true, opacity: 1 });
  const pts = new THREE.Points(geo, mat);
  scene.add(pts);

  const start = performance.now();
  const DURATION = 1500;
  function tick(now) {
    const t = (now - start) / 1000;
    const elapsed = now - start;
    for (let i = 0; i < N; i++) {
      pos[i * 3] = vel[i][0] * t;
      pos[i * 3 + 1] = vel[i][1] * t - 9.8 * t * t * 0.5;
      pos[i * 3 + 2] = vel[i][2] * t;
    }
    geo.attributes.position.needsUpdate = true;
    mat.opacity = Math.max(0, 1 - elapsed / DURATION);
    renderer.render(scene, camera);
    if (elapsed < DURATION) {
      requestAnimationFrame(tick);
    } else {
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      canvas.remove();
    }
  }
  requestAnimationFrame(tick);
}

// ============================================================ routing
function route() {
  if (activeEditor) {
    activeEditor.destroy();
    activeEditor = null;
  }
  const hash = location.hash.replace(/^#\/?/, "");
  const parts = hash.split("/").filter(Boolean);
  updateChrome();
  if (parts.length === 0) return renderHome();
  if (parts[0] === "review") return renderReview();
  if (parts[0] === "mastery") return renderMastery();
  if (parts[0] === "help") return renderHelp();
  if (parts[0] === "done") return renderDone();
  if (parts.length === 1) return renderSet(parts[0]);
  return renderProblem(parts[0], parts[1]);
}

// ============================================================ boot
setTheme(localStorage.getItem(STORE.theme) || "dark");
migrateOldSolved();
updateChrome();
initHero();
window.addEventListener("hashchange", route);
route();
