// Headless smoke test: now that the app uses classic scripts (no ES modules),
// it must work over BOTH file:// and http://. Walks nav, solves a problem live,
// checks spaced-repetition + solution gating + theme toggle.
const { chromium } = require("playwright");
const path = require("path");

const FILE_URL = "file://" + path.join(__dirname, "..", "index.html").replace(/\\/g, "/");
const HTTP_URL = "http://localhost:8733/index.html";

async function walk(browser, url, label, full) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

  console.log(`\n=== [${label}] ${url}`);
  await page.goto(url, { waitUntil: "load" });
  await page.waitForSelector(".cat-card", { timeout: 10000 });
  console.log("  home cards:", await page.locator(".cat-card").count());
  console.log("  pill:", (await page.locator("#solved-count").textContent()).trim());

  await page.click('a[data-route="mastery"]');
  await page.waitForSelector(".mastery-row");
  console.log("  mastery rows:", await page.locator(".mastery-row").count());

  await page.click('a[data-route="home"]');
  await page.click('a[href="#/warmup1"]');
  await page.waitForSelector(".prob-row");
  await page.click('a[href="#/warmup1/double_or_zero"]');
  await page.waitForSelector("#go-btn");
  await page.waitForSelector(".CodeMirror", { timeout: 8000 });
  console.log("  CodeMirror mounted:", (await page.locator(".CodeMirror").count()) > 0);

  console.log("  solution gated:", (await page.locator("#solution-block summary").textContent()).includes("🔒"));

  // type a correct one-line body at end of the indented stub
  await page.click(".CodeMirror");
  await page.keyboard.press("Control+End");
  await page.keyboard.type("return 0 if n < 0 else n * 2");

  if (full) {
    console.log("  running tests (loading Pyodide ~20s)...");
    await page.click("#go-btn");
    await page.waitForSelector(".banner.pass", { timeout: 90000 });
    console.log("  PASS banner:", await page.locator(".banner.pass").isVisible());
    console.log("  result rows:", await page.locator(".results-table tbody tr").count());
    console.log("  pill after solve:", (await page.locator("#solved-count").textContent()).trim());
    await page.waitForTimeout(300);
    console.log("  solution unlocked:", (await page.locator("#solution-block summary").textContent()).includes("💡"));

    // freshly solved -> due in 1 day, so review queue is empty (correct spaced-repetition behavior)
    await page.click('a[data-route="review"]');
    await page.waitForTimeout(200);
    console.log("  review empty right after solving (expected):", await page.locator(".empty-note").isVisible());

    // fast-forward the due date into the past, reload -> item should now be due
    await page.evaluate(() => {
      const p = JSON.parse(localStorage.getItem("pybat.progress"));
      p["warmup1/double_or_zero"].dueAt = Date.now() - 1000;
      localStorage.setItem("pybat.progress", JSON.stringify(p));
    });
    await page.reload({ waitUntil: "load" });
    await page.waitForSelector("#nav-review");
    await page.waitForTimeout(400);
    console.log("  review badge after fast-forward:", await page.locator("#nav-review .badge").textContent().catch(() => "none"));
    await page.click('a[data-route="review"]');
    await page.waitForSelector(".prob-row");
    console.log("  review queue rows when due:", await page.locator(".prob-row").count());

    // theme toggle + screenshots
    await page.click('a[data-route="home"]');
    const b = await page.getAttribute("html", "data-theme");
    await page.click("#theme-toggle");
    const a = await page.getAttribute("html", "data-theme");
    console.log(`  theme toggle: ${b} -> ${a}`);
    await page.click("#theme-toggle"); // back to dark for the screenshot
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(__dirname, "shot-home.png") });
    await page.evaluate(() => { location.hash = "#/debug2/parse_config"; });
    await page.waitForSelector(".CodeMirror");
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(__dirname, "shot-problem.png") });
  }

  console.log(errors.length ? "  ERRORS: " + errors.join(" | ") : "  no console/page errors");
  await ctx.close();
  return errors;
}

(async () => {
  const browser = await chromium.launch();
  await walk(browser, FILE_URL, "file://", false); // must work now
  await walk(browser, HTTP_URL, "http://", true); // full walk + Pyodide
  await browser.close();
  console.log("\ndone.");
})().catch((e) => { console.error("CHECK FAILED:", e); process.exit(1); });
