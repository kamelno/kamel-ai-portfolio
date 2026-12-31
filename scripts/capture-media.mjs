// Captures real screenshots, screen recordings and brand assets from the running site.
// Usage: npm run build && npm start (or next start -p 3100), then
//   BASE_URL=http://localhost:3100 [DEMO_URL=http://127.0.0.1:5055] node scripts/capture-media.mjs [screens|videos|brand|all]
// Videos are recorded by Playwright (WebM) and converted to MP4 + GIF with FFmpeg
// (FFMPEG env var, or `python -m pip install imageio-ffmpeg`).
import { chromium, devices } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const DEMO = process.env.DEMO_URL; // optional: restaurant assistant running locally
const OUT = "portfolio-media";
const what = process.argv[2] ?? "all";
const caseStudies = ["ai-lead-qualifier", "restaurant-ai-assistant", "smart-energy-optimizer"];
const dirs = [
  "screenshots/desktop", "screenshots/mobile", "screenshots/projects",
  "videos/main-showcase", "videos/project-demos", "videos/mobile-demo", "videos/raw",
  "gifs", "thumbnails", "social-media-assets",
];
for (const d of dirs) mkdirSync(join(OUT, d), { recursive: true });

function ffmpegPath() {
  if (process.env.FFMPEG) return process.env.FFMPEG;
  return execFileSync("python", ["-c", "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())"]).toString().trim();
}

const browser = await chromium.launch();

async function settle(page) {
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2600); // let the hero schematic finish drawing
}

/** Eased scroll so recordings look deliberate rather than jumpy. */
async function smoothScrollTo(page, target, ms = 1400) {
  await page.evaluate(
    async ({ target, ms }) => {
      const el = typeof target === "string" ? document.querySelector(target) : null;
      const header = 72;
      const to = el ? el.getBoundingClientRect().top + window.scrollY - header : target;
      const from = window.scrollY;
      const start = performance.now();
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      await new Promise((resolve) => {
        const step = (now) => {
          const t = Math.min(1, (now - start) / ms);
          window.scrollTo(0, from + (to - from) * ease(t));
          t < 1 ? requestAnimationFrame(step) : resolve();
        };
        requestAnimationFrame(step);
      });
    },
    { target, ms },
  );
}

// ---------------------------------------------------------------- screenshots
async function screenshots() {
  const sections = ["about", "skills", "projects", "background", "opportunities", "contact"];

  for (const theme of ["light", "dark"]) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: theme });
    const page = await ctx.newPage();
    await page.goto(BASE + "/");
    await settle(page);
    const d = `${OUT}/screenshots/desktop`;
    await page.screenshot({ path: `${d}/home-hero-${theme}-1440.png` });
    if (theme === "light") {
      await page.screenshot({ path: `${d}/home-full-page-light-1440.png`, fullPage: true });
      for (const [i, s] of sections.entries()) {
        await page.locator(`#${s}`).screenshot({ path: `${d}/section-${String(i + 2).padStart(2, "0")}-${s}.png` });
      }
      await page.goto(BASE + "/cv");
      await settle(page);
      await page.screenshot({ path: `${d}/cv-page.png`, fullPage: true });
      await page.goto(BASE + "/missing-page");
      await settle(page);
      await page.screenshot({ path: `${d}/custom-404.png` });
    } else {
      await page.screenshot({ path: `${d}/home-full-page-dark-1440.png`, fullPage: true });
    }
    await ctx.close();
  }

  // project case studies, desktop
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light" });
    const page = await ctx.newPage();
    for (const slug of caseStudies) {
      await page.goto(`${BASE}/projects/${slug}`);
      await settle(page);
      await page.screenshot({ path: `${OUT}/screenshots/projects/${slug}-header-desktop.png` });
      await page.screenshot({ path: `${OUT}/screenshots/projects/${slug}-full-page-desktop.png`, fullPage: true });
    }
    await ctx.close();
  }

  // mobile
  {
    const ctx = await browser.newContext({ ...devices["iPhone 14"], colorScheme: "light" });
    const page = await ctx.newPage();
    const m = `${OUT}/screenshots/mobile`;
    await page.goto(BASE + "/");
    await settle(page);
    await page.screenshot({ path: `${m}/home-hero-iphone14.png` });
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${m}/navigation-menu-open.png` });
    await page.getByRole("button", { name: "Close menu" }).click();
    await page.screenshot({ path: `${m}/home-full-page-iphone14.png`, fullPage: true });
    for (const s of ["skills", "projects", "contact"]) {
      await page.locator(`#${s}`).screenshot({ path: `${m}/section-${s}.png` });
    }
    for (const slug of caseStudies) {
      await page.goto(`${BASE}/projects/${slug}`);
      await settle(page);
      await page.screenshot({ path: `${OUT}/screenshots/projects/${slug}-mobile.png` });
    }
    await ctx.close();
  }
  console.log("screenshots done");
}

// ---------------------------------------------------------------- videos
const cues = [];
function cue(t0, text) {
  cues.push({ t: (Date.now() - t0) / 1000, text });
}
function srt(list, total) {
  const fmt = (s) => {
    const ms = Math.max(0, Math.round(s * 1000));
    const h = String(Math.floor(ms / 3600000)).padStart(2, "0");
    const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0");
    const sec = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
    return `${h}:${m}:${sec},${String(ms % 1000).padStart(3, "0")}`;
  };
  return list
    .map((c, i) => `${i + 1}\n${fmt(c.t)} --> ${fmt(list[i + 1]?.t ?? total)}\n${c.text}\n`)
    .join("\n");
}

async function record(name, folder, contextOpts, script) {
  const raw = join(OUT, "videos/raw", name);
  rmSync(raw, { recursive: true, force: true });
  mkdirSync(raw, { recursive: true });
  const size = contextOpts.viewport;
  const ctx = await browser.newContext({ ...contextOpts, recordVideo: { dir: raw, size } });
  const page = await ctx.newPage();
  cues.length = 0;
  const t0 = Date.now();
  await script(page, t0);
  const total = (Date.now() - t0) / 1000;
  await ctx.close();
  const webm = join(raw, readdirSync(raw).find((f) => f.endsWith(".webm")));
  const base = join(OUT, "videos", folder, name);
  const srtPath = `${base}.srt`;
  writeFileSync(srtPath, srt([...cues], total));

  const ff = ffmpegPath();
  // Trim the blank first frames before the page paints, encode H.264 for wide compatibility,
  // and embed the captions as a selectable subtitle track.
  execFileSync(ff, ["-y", "-loglevel", "error", "-ss", "0.4", "-i", webm, "-i", srtPath,
    "-map", "0:v", "-map", "1:s", "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-pix_fmt", "yuv420p",
    "-c:s", "mov_text", "-metadata:s:s:0", "language=eng", "-movflags", "+faststart", `${base}.mp4`]);
  // Burned-in caption version for platforms that ignore subtitle tracks (LinkedIn, Upwork).
  const srtEsc = srtPath.replace(/\\/g, "/").replace(/^([A-Za-z]):/, "$1\\:");
  execFileSync(ff, ["-y", "-loglevel", "error", "-ss", "0.4", "-i", webm,
    "-vf", `subtitles='${srtEsc}':force_style='FontName=Arial,FontSize=${size.width > 1000 ? 13 : 11},PrimaryColour=&H00FFFFFF,BackColour=&H403D2114,BorderStyle=4,Outline=0,Shadow=0,MarginV=28'`,
    "-c:v", "libx264", "-preset", "slow", "-crf", "21", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${base}-captioned.mp4`]);
  console.log(`recorded ${base}.mp4 (${total.toFixed(1)}s)`);
  return { base, total };
}

async function videos() {
  const desktop = { viewport: { width: 1920, height: 1080 }, colorScheme: "light" };

  // Video 01: main portfolio walkthrough
  const main = await record("01-portfolio-main-showcase", "main-showcase", desktop, async (page, t0) => {
    await page.goto(BASE + "/");
    cue(t0, "Kamel Mohamed Kamel, AI Automation Engineer");
    await page.waitForTimeout(3800);
    cue(t0, "The hero shows the lead qualifier's real routing flow");
    await page.waitForTimeout(2200);
    const stops = [
      ["#about", "About: background, approach and goals", 3200],
      ["#skills", "Skills, each linked to the project that proves it", 3600],
      ["#projects", "Featured projects with architecture and status", 3200],
      ["#projects article:nth-of-type(2)", "Restaurant assistant: Flask and OpenAI tool calling", 2600],
      ["#projects article:nth-of-type(3)", "Energy optimizer: XGBoost forecasts and LP dispatch", 2600],
      ["#background", "Education at Galala University and verified certificate", 3200],
      ["#opportunities", "Open to internships, projects and programs", 2600],
      ["#contact", "Contact form with validation and spam protection", 3000],
    ];
    for (const [sel, text, wait] of stops) {
      cue(t0, text);
      await smoothScrollTo(page, sel, 1500);
      await page.waitForTimeout(wait);
    }
    cue(t0, "Theme switch: light and dark");
    await page.getByRole("button", { name: /Switch between light and dark/ }).first().click();
    await page.waitForTimeout(2000);
    await smoothScrollTo(page, 0, 2200);
    await page.waitForTimeout(2200);
  });

  // Video 02: project showcase, including the restaurant assistant running live in demo mode
  await record("02-project-showcase", "project-demos", desktop, async (page, t0) => {
    await page.goto(BASE + "/#projects");
    cue(t0, "Project filter by category");
    await page.waitForTimeout(1800);
    for (const f of ["AI agents", "ML and optimization", "All"]) {
      await page.locator("#projects").getByRole("button", { name: f }).click();
      await page.waitForTimeout(1300);
    }
    const titles = {
      "ai-lead-qualifier": "Lead qualifier: FastAPI, n8n, Claude, PostgreSQL. 103 tests",
      "restaurant-ai-assistant": "Restaurant assistant: Flask, OpenAI tool calling. 116 tests",
      "smart-energy-optimizer": "Energy optimizer: XGBoost and HiGHS LP, on simulated data",
    };
    for (const slug of caseStudies) {
      await page.goto(`${BASE}/projects/${slug}`);
      cue(t0, titles[slug]);
      await page.waitForTimeout(2600);
      cue(t0, "Problem, solution and architecture in data-flow order");
      await smoothScrollTo(page, "#overview", 1400);
      await page.waitForTimeout(2200);
      await smoothScrollTo(page, "#architecture", 1400);
      await page.waitForTimeout(2600);
      cue(t0, "Features, technologies and known limits");
      await smoothScrollTo(page, "#features", 1400);
      await page.waitForTimeout(2600);
    }
    if (DEMO) {
      await page.goto(DEMO);
      cue(t0, "Restaurant assistant running locally in demo mode (no API key)");
      await page.waitForTimeout(2200);
      for (const q of ["What are your opening hours?", "Recommend a vegetarian main under $22", "Do you have delivery?"]) {
        await page.fill("#input", "");
        await page.locator("#input").pressSequentially(q, { delay: 35 });
        await page.click("#send");
        cue(t0, `Customer asks: ${q}`);
        await page.waitForTimeout(3000);
      }
    }
  });

  // Video 03: mobile experience
  const phone = devices["iPhone 14"];
  await record("03-mobile-experience", "mobile-demo", { viewport: phone.viewport, userAgent: phone.userAgent, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "light" }, async (page, t0) => {
    await page.goto(BASE + "/");
    cue(t0, "Mobile layout on a 390px screen");
    await page.waitForTimeout(3600);
    cue(t0, "Menu opens and jumps to a section");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.waitForTimeout(1500);
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Projects" }).click();
    await page.waitForTimeout(2200);
    cue(t0, "Projects stack into a single column");
    await smoothScrollTo(page, "#projects article:nth-of-type(2)", 1500);
    await page.waitForTimeout(1800);
    await page.locator("#projects article").first().getByRole("link", { name: /Read the case study/ }).click();
    await page.waitForURL(/ai-lead-qualifier/);
    cue(t0, "Case study page on mobile");
    await page.waitForTimeout(2400);
    await smoothScrollTo(page, "#architecture", 1600);
    await page.waitForTimeout(2200);
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.waitForTimeout(900);
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Contact" }).click();
    await page.waitForTimeout(1800);
    cue(t0, "Contact form validates before sending");
    await page.waitForTimeout(1200);
    await page.getByRole("button", { name: "Send message" }).click();
    await page.waitForTimeout(2600);
  });

  // GIF preview from the first 10s of the main showcase, plus a thumbnail
  const ff = ffmpegPath();
  execFileSync(ff, ["-y", "-loglevel", "error", "-t", "10", "-i", `${main.base}.mp4`,
    "-vf", "fps=12,scale=960:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=96[p];[b][p]paletteuse=dither=bayer:bayer_scale=4",
    `${OUT}/gifs/portfolio-hero-preview.gif`]);
  execFileSync(ff, ["-y", "-loglevel", "error", "-ss", "4", "-i", `${main.base}.mp4`, "-frames:v", "1", `${OUT}/thumbnails/video-01-main-showcase.png`]);
  rmSync(join(OUT, "videos/raw"), { recursive: true, force: true });
  console.log("videos done");
}

// ---------------------------------------------------------------- brand assets
async function brand() {
  const names = [
    "linkedin-banner", "linkedin-post", "github-social",
    ...caseStudies.map((s) => `upwork-${s}`), ...caseStudies.map((s) => `showcase-${s}`),
  ];
  const ctx = await browser.newContext({ viewport: { width: 1700, height: 1200 }, deviceScaleFactor: 1, colorScheme: "light" });
  const page = await ctx.newPage();
  for (const n of names) {
    await page.goto(`${BASE}/brand/${n}`);
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.fonts.ready);
    const folder = n.startsWith("upwork-") ? "thumbnails" : "social-media-assets";
    await page.locator("#canvas").screenshot({ path: `${OUT}/${folder}/${n}.png` });
  }
  await ctx.close();
  console.log("brand assets done");
}

if (what === "screens" || what === "all") await screenshots();
if (what === "brand" || what === "all") await brand();
if (what === "videos" || what === "all") await videos();
await browser.close();
