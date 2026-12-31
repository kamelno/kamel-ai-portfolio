// Prints the /cv page to public/cv/Kamel-Mohamed-CV.pdf.
// Usage: start the site (npm run build && npm start), then `npm run cv`.
// BASE_URL defaults to http://localhost:3000.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const out = "public/cv/Kamel-Mohamed-CV.pdf";
mkdirSync("public/cv", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ colorScheme: "light" });
await page.goto(`${base}/cv`, { waitUntil: "networkidle" });
await page.emulateMedia({ media: "print", colorScheme: "light" });
await page.pdf({
  path: out,
  format: "A4",
  printBackground: false,
  margin: { top: "14mm", bottom: "14mm", left: "15mm", right: "15mm" },
});
await browser.close();
console.log(`Wrote ${out}`);
