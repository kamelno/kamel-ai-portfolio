import { expect, test, type Page } from "@playwright/test";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

test("home page renders every section without console errors", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Kamel Mohamed");
  for (const id of ["about", "skills", "projects", "background", "opportunities", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("desktop navigation jumps to sections", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop nav only");
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects-title")).toBeInViewport();
});

test("mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const menu = page.getByRole("navigation", { name: "Mobile" });
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Contact" }).click();
  await expect(menu).toBeHidden();
  await expect(page.locator("#contact-title")).toBeInViewport();
});

test("project filter narrows the list", async ({ page }) => {
  await page.goto("/");
  const projects = page.locator("#projects");
  await projects.getByRole("button", { name: "ML and optimization" }).click();
  await expect(projects.getByRole("heading", { name: "Smart Renewable Energy Optimizer" })).toBeVisible();
  await expect(projects.getByText("AI Lead Qualification Agent")).toHaveCount(0);
  await projects.getByRole("button", { name: "All" }).click();
  await expect(projects.getByText("AI Lead Qualification Agent").first()).toBeVisible();
});

test("case study pages load and link back", async ({ page }) => {
  for (const slug of ["ai-lead-qualifier", "restaurant-ai-assistant", "smart-energy-optimizer"]) {
    const errors = trackErrors(page);
    const res = await page.goto(`/projects/${slug}`);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: "Architecture" })).toBeVisible();
    await expect(page.getByRole("link", { name: /View source on GitHub/ })).toHaveAttribute("href", /github\.com\/kamelno\//);
    expect(errors).toEqual([]);
  }
});

test("unknown routes show the custom 404", async ({ page }) => {
  const res = await page.goto("/this-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("isn't on the route");
});

test("contact form validates before sending", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await expect(page.getByText("Enter your email so I can reply.")).toBeVisible();
  await expect(page.getByLabel("Name")).toBeFocused();
});

test("contact form reports delivery status honestly", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByLabel("Name").fill("E2E Tester");
  await page.getByLabel("Email").fill("tester@example.org");
  await page.getByLabel("Topic").selectOption("Automation project");
  await page.getByLabel("Message").fill("Automated end-to-end test of the contact form.");
  await page.waitForTimeout(3200); // the form rejects submissions faster than 3s
  await page.getByRole("button", { name: "Send message" }).click();
  // Without RESEND_API_KEY the API returns 503 and the form points to LinkedIn.
  const alert = page.locator("form [role=alert]");
  const sent = page.getByRole("status").filter({ hasText: "Message sent" });
  await expect(alert.or(sent)).toBeVisible();
  if (await alert.isVisible()) await expect(alert).toContainText("LinkedIn");
});

test("theme toggle switches and persists", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const before = (await html.getAttribute("class"))?.includes("dark") ?? false;
  await page.getByRole("button", { name: /Switch between light and dark/ }).first().click();
  await expect(html).toHaveClass(before ? /^(?!.*dark)/ : /dark/);
  await page.reload();
  await expect(html).toHaveClass(before ? /^(?!.*dark)/ : /dark/);
});

test("all internal links and assets resolve", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!));
  const internal = [...new Set(hrefs.filter((h) => h.startsWith("/")).map((h) => h.split("#")[0] || "/"))];
  internal.push("/cv", "/sitemap.xml", "/robots.txt", "/opengraph-image", "/icon.svg");
  for (const path of internal) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
});

test("security headers are present", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("contact API rejects bad input", async ({ request }) => {
  const res = await request.post("/api/contact", { data: { name: "" } });
  expect(res.status()).toBe(422);
  const bad = await request.post("/api/contact", { data: Buffer.from("{not json"), headers: { "content-type": "application/json" } });
  expect(bad.status()).toBe(400);
});

test("opening a case study from mid-page lands at the top", async ({ page }) => {
  await page.goto("/");
  await page.locator("#projects article").first().scrollIntoViewIfNeeded();
  await page.locator("#projects article").first().getByRole("link", { name: /Read the case study/ }).click();
  await page.waitForURL(/\/projects\/ai-lead-qualifier$/);
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 3000 }).toBeLessThan(10);
});
