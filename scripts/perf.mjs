// Measures LCP, CLS, FCP and transferred bytes with throttled CPU/network (Chromium CDP).
// Usage: BASE_URL=http://localhost:3100 node scripts/perf.mjs
import { chromium, devices } from "@playwright/test";
const base = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch();
const rows = [];
for (const [label, opts, throttle] of [
  ["mobile (4x CPU, ~1.6 Mbps)", devices["Pixel 7"], { cpu: 4, down: 1.6e6 / 8, up: 750e3 / 8, latency: 150 }],
  ["desktop (no throttling)", { viewport: { width: 1440, height: 900 } }, null],
]) {
  for (const path of ["/", "/projects/ai-lead-qualifier"]) {
    const ctx = await browser.newContext(opts);
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    await cdp.send("Network.enable");
    if (throttle) {
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: throttle.cpu });
      await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: throttle.latency, downloadThroughput: throttle.down, uploadThroughput: throttle.up });
    }
    let bytes = 0;
    cdp.on("Network.loadingFinished", (e) => (bytes += e.encodedDataLength));
    await page.addInitScript(() => {
      window.__m = { lcp: 0, cls: 0 };
      new PerformanceObserver((l) => l.getEntries().forEach((e) => (window.__m.lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => l.getEntries().forEach((e) => !e.hadRecentInput && (window.__m.cls += e.value))).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.waitForTimeout(3000);
    const m = await page.evaluate(() => ({ ...window.__m, fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0 }));
    rows.push({ profile: label, path, FCP_ms: Math.round(m.fcp), LCP_ms: Math.round(m.lcp), CLS: +m.cls.toFixed(3), transferred_KB: Math.round(bytes / 1024) });
    await ctx.close();
  }
}
console.table(rows);
await browser.close();
