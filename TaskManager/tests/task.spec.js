import { test, expect } from "@playwright/test";

test("user can add a task", async ({ page }) => {
  await page.goto("http://localhost:5173");

  await page.fill('[data-testid="task-input"]', "Learn Playwright");

  await page.click('[data-testid="add-task-btn"]');

  await expect(
    page.locator("span", { hasText: "Learn Playwright" }),
  ).toBeVisible();
});

test("empty task should not be added", async ({ page }) => {
  await page.goto("http://localhost:5173");

  await page.click('[data-testid="add-task-btn"]');

  await expect(page.locator("li")).toHaveCount(0);
});

test("user can delete a task", async ({ page }) => {
  await page.goto("http://localhost:5173");

  await page.fill('[data-testid="task-input"]', "Delete me");
  await page.click('[data-testid="add-task-btn"]');

  await expect(page.getByText("Delete me")).toBeVisible();

  await page.click('[data-testid="delete-task-0"]');

  await expect(page.getByText("Delete me")).not.toBeVisible();
});
