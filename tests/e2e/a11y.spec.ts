import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

for (const path of ["/", "/projects/ai-lead-qualifier", "/projects/restaurant-ai-assistant", "/cv", "/missing"]) {
  for (const theme of ["light", "dark"] as const) {
    test(`no WCAG A/AA violations on ${path} (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(path);
      await page.waitForTimeout(2600); // hero diagram finishes its draw-in
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} (${v.nodes[0]?.target})`);
      expect(summary).toEqual([]);
    });
  }
}
