import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";

test("filters, search, pagination and genuine no-classes state", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/preview/coordinator");
  await expect(page.locator("html")).toHaveAttribute("data-preview-ready", "true");
  await expect(page.getByTestId("student-count")).toHaveText("24");
  await expect(page.getByTestId("teacher-count")).toHaveText("4");
  await expect(page.getByTestId("below-count")).toHaveText("8");
  await expect(page.locator("tbody tr")).toHaveCount(6);
  await page.getByRole("button", { name: "Next page" }).click();
  await expect(page).toHaveURL(/page=2/);
  await expect(page.getByText("7–12 of 16 records")).toBeVisible();
  await page.getByLabel("Semester", { exact: true }).selectOption("1");
  await expect(page.getByTestId("student-count")).toHaveText("6");
  await expect(page.getByTestId("below-count")).toHaveText("2");
  await expect(page.locator("tbody tr")).toHaveCount(4);
  await page.getByLabel("Subject", { exact: true }).selectOption("off-1-1");
  await expect(page.locator("tbody tr")).toHaveCount(2);
  await page.getByLabel("Search below-minimum records").fill("DEMO-S1-03");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page.reload();
  await expect(page.getByLabel("Search below-minimum records")).toHaveValue("DEMO-S1-03");
  await page.getByLabel("Search below-minimum records").fill("no matching student");
  await expect(page.getByText("No matching records", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await page.getByLabel("Attendance period").selectOption("2026-09");
  await expect(page.getByTestId("below-count")).toHaveText("1");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await page.getByLabel("Attendance period").selectOption("2026-11");
  await expect(page.getByText("No classes this month", { exact: true })).toBeVisible();
  await expect(page.getByTestId("below-count")).toHaveText("—");
  await expect(page.locator(".chart-count")).toHaveCount(0);
  await page.getByRole("button", { name: "View full term" }).click();
  await expect(page.getByTestId("below-count")).toHaveText("2");
  await page.getByRole("button", { name: "Reset filters" }).click();
  await expect(page.getByTestId("student-count")).toHaveText("24");
  expect(errors).toEqual([]);
});

test("mobile navigation traps focus and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/preview/coordinator");
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Tab");
  expect(await page.getByRole("dialog").evaluate((dialog) => dialog.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(menu).toBeFocused();
});

test("keyboard skip link and invalid query recovery", async ({ page }) => {
  await page.goto("/preview/coordinator?semester=99&subject=bad&period=bad&page=NaN");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to overview" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
  await expect(page.getByTestId("student-count")).toHaveText("24");
  await expect(page.locator("tbody tr")).toHaveCount(6);
  await expect(page.getByRole("button", { name: /start attendance/i })).toHaveCount(0);
});

test("responsive captures and page overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await mkdir("artifacts/phase-1", { recursive: true });
  const pass = process.env.SCREENSHOT_PASS ?? "refined-final";
  for (const width of [1440, 1280, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 1000 });
    await page.goto("/preview/coordinator");
    await expect(page.getByTestId("below-count")).toHaveText("8");
    await expect(page.locator("html")).toHaveAttribute("data-preview-ready", "true");
    await expect(page.locator('[data-slot="skeleton"]')).toHaveCount(0);
    await expect(page.locator(width < 700 ? '.mobile-records .attendance-record' : '.desktop-records tbody tr')).toHaveCount(6);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: `artifacts/phase-1/coordinator-${width}-${pass}.png`, fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.screenshot({ path: `artifacts/phase-1/navigation-390-${pass}.png`, fullPage: true });
  await page.keyboard.press("Escape");
  await page.getByLabel("Attendance period").selectOption("2026-11");
  await expect(page.getByText("No classes this month", { exact: true })).toBeVisible();
  await page.screenshot({ path: `artifacts/phase-1/no-classes-390-${pass}.png`, fullPage: true });
  expect(errors).toEqual([]);
});

test("automated accessibility: desktop, mobile drawer and empty state", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/preview/coordinator");
    await expect(page.locator("html")).toHaveAttribute("data-preview-ready", "true");
    expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations).toEqual([]);
  }
  await page.getByRole("button", { name: "Open navigation" }).click();
  expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await page.getByLabel("Attendance period").selectOption("2026-11");
  expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations).toEqual([]);
});

test("development-only loading and error visuals with retry", async ({ page }) => {
  const pass = process.env.SCREENSHOT_PASS ?? "refined-final";
  for (const state of ["loading", "error"]) {
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/preview/coordinator?preview_state=${state}`);
      await expect(page.getByText(state === "loading" ? "Loading fictional overview…" : "Overview unavailable", { exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.screenshot({ path: `artifacts/phase-1/${state}-${width}-${pass}-state-check.png`, fullPage: true });
      expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations).toEqual([]);
    }
  }
  await page.getByRole("button", { name: "Retry overview" }).click();
  await expect(page.getByRole("heading", { name: "Department overview" })).toBeVisible();
});


test("mobile records show complete attendance without horizontal scrolling", async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/preview/coordinator");
    await expect(page.locator("html")).toHaveAttribute("data-preview-ready", "true");
    const records = page.getByRole("list", { name: "Below-minimum attendance records" });
    await expect(records).toBeVisible();
    await expect(records.getByRole("article")).toHaveCount(6);
    const first = records.getByRole("article").first();
    await expect(first).toContainText("Demo Student 1-03");
    await expect(first).toContainText("DEMO-S1-03");
    await expect(first).toContainText("Data and Excel");
    await expect(first).toContainText("Semester 1");
    await expect(first).toContainText("50%");
    await expect(first).toContainText("2 / 4 attended");
    await expect(first).toContainText("Below minimum");
    await expect(page.getByRole("table")).toHaveCount(0);
    expect(await records.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    await page.getByLabel("Semester", { exact: true }).selectOption("1");
    await page.getByLabel("Subject", { exact: true }).selectOption("off-1-1");
    await expect(records.getByRole("article")).toHaveCount(2);
    await page.getByLabel("Search below-minimum records").fill("DEMO-S1-03");
    await expect(records.getByRole("article")).toHaveCount(1);
  }
});

test("review records lead the desktop workspace", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/preview/coordinator");
  await expect(page.locator("html")).toHaveAttribute("data-preview-ready", "true");
  const metrics = await page.locator(".metrics").boundingBox();
  const review = await page.locator("#attention").boundingBox();
  const insights = await page.locator(".insights-column").boundingBox();
  expect(review!.y).toBeGreaterThanOrEqual(metrics!.y + metrics!.height);
  expect(review!.y - metrics!.y - metrics!.height).toBeLessThan(32);
  expect(review!.y).toBeLessThan(400);
  expect(insights!.x).toBeGreaterThan(review!.x + review!.width);
  await expect(page.getByRole("table")).toBeVisible();
  await expect(page.getByRole("list", { name: "Below-minimum attendance records" })).toHaveCount(0);
});
