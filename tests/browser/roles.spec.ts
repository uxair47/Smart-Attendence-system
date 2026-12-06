import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const role of ["teacher", "student"] as const) {
  for (const width of [1440, 390] as const) {
    test(`${role} preview at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/preview/${role}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByText("Demo preview")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(accessibility.violations).toEqual([]);
      await page.screenshot({ path: `artifacts/phase-1/${role}-${width}-phase-1c1.png`, fullPage: true });
    });
  }
}

test("student period uses finalized monthly counts", async ({ page }) => {
  await page.goto("/preview/student");
  await page.getByRole("link", { name: "November 2026" }).click();
  await expect(page).toHaveURL(/period=2026-11/);
  await expect(page.getByText("No classes", { exact: true }).first()).toBeVisible();
});
