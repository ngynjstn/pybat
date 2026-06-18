const { chromium } = require("playwright");
const path = require("path");
const URL = "file://" + path.join(__dirname, "..", "index.html").replace(/\\/g, "/");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on("console", (m) => console.log(`[console.${m.type()}] ${m.text()}`));
  page.on("pageerror", (e) => console.log(`[pageerror] ${e.message}`));
  page.on("requestfailed", (r) => console.log(`[reqfailed] ${r.url()} :: ${r.failure()?.errorText}`));
  await page.goto(URL, { waitUntil: "load" });
  await page.waitForTimeout(2500);
  console.log("cards:", await page.locator(".cat-card").count());
  console.log("pill:", (await page.locator("#solved-count").textContent()).trim());
  console.log("typeof CodeMirror:", await page.evaluate(() => typeof CodeMirror));
  console.log("typeof THREE:", await page.evaluate(() => typeof THREE));
  console.log("typeof PROBLEM_SETS:", await page.evaluate(() => typeof window.PROBLEM_SETS));
  console.log("#main len:", await page.evaluate(() => document.getElementById("main").innerHTML.length));
  await browser.close();
})();
