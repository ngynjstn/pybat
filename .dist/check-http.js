// Focused http check with live error logging.
const { chromium } = require("playwright");
const path = require("path");
const URL = "http://localhost:8733/index.html";

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  page.on("console", (m) => console.log(`  [console.${m.type()}] ${m.text()}`));
  page.on("pageerror", (e) => console.log(`  [pageerror] ${e.message}`));
  page.on("requestfailed", (r) => console.log(`  [reqfailed] ${r.url()} :: ${r.failure()?.errorText}`));

  console.log("goto", URL);
  await page.goto(URL, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  const cards = await page.locator(".cat-card").count();
  console.log("category cards:", cards);
  console.log("pill:", (await page.locator("#solved-count").textContent()).trim());
  if (cards === 0) {
    const html = await page.locator("#main").innerHTML();
    console.log("#main innerHTML (first 300):", JSON.stringify(html.slice(0, 300)));
  }
  await browser.close();
})().catch((e) => { console.error("FAILED:", e.message); process.exit(1); });
