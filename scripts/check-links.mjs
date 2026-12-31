// Checks every external link rendered on the site. Usage: BASE_URL=http://localhost:3100 node scripts/check-links.mjs
// LinkedIn (999) and Upwork (403) block automated clients; those codes are reported as "bot-blocked",
// and must be checked by hand in a browser.
const base = process.env.BASE_URL ?? "http://localhost:3000";
const pages = ["/", "/cv", "/projects/ai-lead-qualifier", "/projects/restaurant-ai-assistant", "/projects/smart-energy-optimizer"];

const urls = new Set();
for (const p of pages) {
  const html = await (await fetch(base + p)).text();
  for (const m of html.matchAll(/<a[^>]+href="(https?:\/\/[^"]+)"/g)) urls.add(m[1].replace(/&amp;/g, "&"));
}

const BOT_BLOCKED = { "www.linkedin.com": [999], "www.upwork.com": [403] };
let failed = 0;
for (const url of [...urls].sort()) {
  let status = 0;
  try {
    const res = await fetch(url, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 link-check" }, signal: AbortSignal.timeout(15000) });
    status = res.status;
  } catch (e) {
    status = -1;
  }
  const host = new URL(url).host;
  const blocked = BOT_BLOCKED[host]?.includes(status);
  const ok = status >= 200 && status < 400;
  if (!ok && !blocked) failed++;
  console.log(`${ok ? "OK  " : blocked ? "BOT " : "FAIL"} ${status}  ${url}`);
}
console.log(`\n${urls.size} external links, ${failed} failed`);
process.exit(failed ? 1 : 0);
