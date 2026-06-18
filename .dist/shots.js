const { chromium } = require("playwright");
const path = require("path");
const URL = "http://localhost:8000/index.html";
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 760 } });
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  await page.goto(URL, { waitUntil: "load" });
  await page.waitForSelector(".cat-card");
  await page.waitForTimeout(900); // let aurora/brand animate, count-up settle

  // hover a card to trigger the cursor spotlight
  const card = page.locator(".cat-card").first();
  const box = await card.boundingBox();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.45);
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(__dirname, "v3-home-dark.png") });

  // light theme
  await page.click("#theme-toggle");
  await page.waitForTimeout(400);
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.45);
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(__dirname, "v3-home-light.png") });

  console.log("errors:", errs.length ? errs.join(" | ") : "none");
  await browser.close();
})();
