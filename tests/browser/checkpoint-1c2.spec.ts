import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const route of ["login", "reports/coordinator", "reports/teacher", "reports/student"]) {
  for (const width of [1440, 390]) {
    test(`${route} renders at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/preview/${route}`);
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(audit.violations).toEqual([]);
      await page.screenshot({ path: `artifacts/phase-1/${route.replace("/", "-")}-${width}-phase-1c2.png`, fullPage: true });
    });
  }
}

test("login validates modes and never signs in", async ({ page }) => {
  await page.goto("/preview/login");
  await page.getByRole("button", { name: "Check sign-in details" }).click();
  await expect(page.getByText("Enter a valid enrollment number.")).toBeVisible();
  await page.getByRole("button", { name: "Teacher or coordinator" }).click();
  await expect(page.getByLabel("Staff email")).toBeVisible();
  await page.getByLabel("Staff email").fill("teacher@example.com");
  await page.getByLabel("Password", { exact: true }).fill("example");
  await page.getByRole("button", { name: "Show password" }).click();
  await expect(page.getByLabel("Password", { exact: true })).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Check sign-in details" }).click();
  await expect(page.getByRole("status")).toContainText("not connected");
  await expect(page).toHaveURL(/preview\/login/);
});

test("staff reports filter and student report stays personal", async ({ page }) => {
  await page.goto("/preview/reports/coordinator");
  await page.getByLabel("Student search").fill("DEMO-S1-03");
  await page.getByRole("button", { name: "Apply filters" }).click();
  await expect(page).toHaveURL(/search=DEMO-S1-03/);
  await expect(page.locator(".report-desktop tbody tr")).toHaveCount(2);
  await page.goto("/preview/reports/teacher");
  await expect(page.locator(".report-desktop tbody tr")).toHaveCount(12);
  await page.goto("/preview/reports/student?period=2026-11");
  await expect(page.locator(".report-desktop tbody tr")).toHaveCount(2);
  await expect(page.getByText("No classes", { exact: true }).first()).toBeVisible();
  await expect(page.locator("body")).not.toContainText("Demo Student 1-01");
});

test("navigation and guarded loading preview", async ({ page }) => {
  await page.goto("/preview/login");
  await page.getByRole("link", { name: "Teacher", exact: true }).click();
  await expect(page).toHaveURL(/preview\/teacher/);
  await page.getByRole("link", { name: "Reports" }).click();
  await expect(page).toHaveURL(/preview\/reports\/teacher/);
  await page.goto("/preview/reports/student?preview_state=loading");
  await expect(page.getByText("Loading report…")).toBeVisible();
});
