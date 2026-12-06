import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("shared simulated class, failure feedback, finalization and reset", async ({ context }) => {
  const teacher = await context.newPage();
  const student = await context.newPage();
  await teacher.goto("/preview/teacher/attendance");
  await student.goto("/preview/student/scan");
  await teacher.evaluate(() => localStorage.clear());
  await teacher.reload();
  await student.reload();
  await expect(student.getByText("No session", { exact: true })).toBeVisible();
  await student.getByRole("button", { name: "Simulate QR scan" }).click();
  await expect(student.getByText("No active session")).toBeVisible();
  await teacher.getByRole("button", { name: "Start simulated attendance" }).click();
  await expect(teacher.getByText("6 eligible students")).toBeVisible();
  await student.getByRole("button", { name: "Simulate QR scan" }).click();
  await expect(student.getByText("Attendance marked Present")).toBeVisible();
  await expect(teacher.getByText("1 Present")).toBeVisible();
  for (const width of [1440, 390]) {
    await teacher.setViewportSize({ width, height: 900 });
    await student.setViewportSize({ width, height: 900 });
    await teacher.screenshot({ path: `artifacts/phase-1/teacher-session-active-${width}-phase-1c3-final.png`, fullPage: true, animations: "disabled" });
    await student.screenshot({ path: `artifacts/phase-1/student-scan-success-${width}-phase-1c3-final.png`, fullPage: true, animations: "disabled" });
  }
  await student.getByRole("button", { name: "Simulate QR scan" }).click();
  await expect(student.getByText("Already marked")).toBeVisible();
  for (const [button, result] of [["Expired QR", "QR expired"], ["Closed session", "Session closed"], ["Ineligible student", "Not on this class roster"], ["Camera denied", "Camera permission denied"], ["Network failure", "Network failure"]]) {
    await student.getByRole("button", { name: button, exact: true }).click();
    await expect(student.getByRole("status").getByText(result, { exact: true })).toBeVisible();
  }
  await teacher.getByLabel("Search students").fill("DEMO-S1-04");
  await expect(teacher.getByText("Demo Student 1-04")).toBeVisible();
  await teacher.getByRole("button", { name: "Absent" }).click();
  await expect(teacher.getByText("Enter a reason before manually marking attendance.")).toBeVisible();
  await teacher.getByLabel("Reason for manual mark").fill("QR unavailable in class");
  await teacher.getByRole("button", { name: "Absent" }).click();
  await expect(teacher.getByText("Reason: QR unavailable in class")).toBeVisible();
  await teacher.getByLabel("Search students").fill("");
  await teacher.getByRole("button", { name: "Close and review" }).click();
  await student.getByRole("button", { name: "Simulate QR scan" }).click();
  await expect(student.getByText("Session closed", { exact: true })).toBeVisible();
  await teacher.getByRole("button", { name: "Review finalization" }).click();
  await expect(teacher.getByText("4 Pending students will become Absent.")).toBeVisible();
  await teacher.getByRole("button", { name: "Finalize attendance" }).click();
  await expect(teacher.getByText("Finalized in this browser.")).toBeVisible();
  await student.goto("/preview/reports/student?period=2026-11");
  await expect(student.locator(".report-mobile").getByText("100%", { exact: true }).first()).toBeVisible();
  await teacher.goto("/preview/reports/teacher?period=2026-11&subject=off-1-1&search=DEMO-S1-03");
  await expect(teacher.locator(".report-mobile").getByText("100%", { exact: true }).first()).toBeVisible();
  await teacher.goto("/preview/coordinator?period=2026-11&semester=1&subject=off-1-1");
  await expect(teacher.getByTestId("below-count")).toHaveText("5");
  await teacher.goto("/preview/teacher/attendance");
  teacher.once("dialog", (dialog) => dialog.accept());
  await teacher.getByRole("button", { name: "Reset simulation" }).click();
  await student.reload();
  await expect(student.locator(".report-mobile").getByText("100%", { exact: true })).toHaveCount(0);
  await expect(student.locator(".report-mobile").getByText("No classes", { exact: false }).first()).toBeVisible();
});

test("desktop and mobile classroom screens render without overflow or accessibility violations", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [path, name] of [["/preview/teacher/attendance", "teacher-session"], ["/preview/student/scan", "student-scan"]]) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(() => ({ width: window.innerWidth, scroll: document.documentElement.scrollWidth, elements: [...document.querySelectorAll("body *")].filter((element) => element.getBoundingClientRect().right > window.innerWidth + 1).slice(0, 5).map((element) => ({ tag: element.tagName, className: element.className, right: element.getBoundingClientRect().right })) }));
      expect(overflow.scroll, JSON.stringify({ path, overflow })).toBeLessThanOrEqual(overflow.width);
      const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(audit.violations).toEqual([]);
      await page.screenshot({ path: `artifacts/phase-1/${name}-${width}-phase-1c3.png`, fullPage: true, animations: "disabled" });
    }
  }
});

test("final desktop and mobile milestone captures", async ({ page }) => {
  const screens = [
    ["/preview/login", "login"],
    ["/preview/coordinator", "coordinator"],
    ["/preview/teacher", "teacher"],
    ["/preview/student", "student"],
    ["/preview/teacher/attendance", "teacher-session"],
    ["/preview/student/scan", "student-scan"],
    ["/preview/reports/teacher", "teacher-report"],
    ["/preview/reports/student", "student-report"],
  ];
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [path, name] of screens) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await page.screenshot({ path: `artifacts/phase-1/${name}-${width}-phase-1c3-final.png`, fullPage: true, animations: "disabled" });
    }
  }
});
