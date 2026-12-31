// Quick review capture: node scripts/shot.mjs <url> <out.png> [width] [height] [full] [dark]
import { chromium } from "@playwright/test";

const [url, out, w = "1440", h = "900", full = "full", theme = "light"] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: +w, height: +h },
  deviceScaleFactor: 1,
  colorScheme: theme === "dark" ? "dark" : "light",
});
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
await page.screenshot({ path: out, fullPage: full === "full" });
console.log(JSON.stringify({ out, errors }));
await browser.close();
