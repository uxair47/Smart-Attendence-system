import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/preview/login", "/preview/coordinator", "/preview/teacher", "/preview/student",
  "/preview/teacher/attendance", "/preview/student/scan",
  "/preview/reports/coordinator", "/preview/reports/teacher", "/preview/reports/student",
];

test("review entry opens all workspaces and the demo form makes no auth claim", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/preview\/login$/);
  for (const role of ["Coordinator", "Teacher", "Student"]) {
    await page.getByRole("navigation", { name: "Demo workspaces" }).getByRole("link", { name: role }).click();
    await expect(page).toHaveURL(new RegExp(`/preview/${role.toLowerCase()}$`));
    await page.getByRole("link", { name: "Switch workspace" }).last().click();
    await expect(page).toHaveURL(/\/preview\/login$/);
  }
  await page.getByRole("button", { name: "Check sign-in details" }).click();
  await expect(page.getByText("Enter a valid enrollment number.")).toBeVisible();
  await page.getByLabel("Enrollment number").fill("DEMO-S1-03");
  await page.getByLabel("Password", { exact: true }).fill("fictional");
  await page.getByRole("button", { name: "Check sign-in details" }).click();
  await expect(page.getByText("Sign-in is not connected in this preview.", { exact: false })).toBeVisible();
});

test("all routes fit desktop, tablet and phone viewports", async ({ page }) => {
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of routes) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), { message: `${path} overflows at ${width}px` }).toBe(true);
      if (path !== "/preview/login") await expect(page.getByRole("link", { name: "Switch workspace" }).last()).toBeVisible();
      if (width === 1440 || width === 390) {
        const name = path.slice("/preview/".length).replaceAll("/", "-");
        await page.screenshot({ path: `artifacts/phase-1/phase-1d-${name}-${width}-final.png`, fullPage: true, animations: "disabled" });
      }
    }
  }
});

test("review entry passes accessibility audit", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/preview/login");
    const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(audit.violations).toEqual([]);
    await page.screenshot({ path: `artifacts/phase-1/phase-1d-entry-${width}-final.png`, fullPage: true, animations: "disabled" });
  }
});
