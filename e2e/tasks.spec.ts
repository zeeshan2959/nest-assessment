import { test, expect } from '@playwright/test';

test('add and toggle a task', async ({ page }) => {
  await page.goto('/contacts');
  await expect(page.locator('text=Tasks')).toBeVisible();

  // add a task
  await page.fill('input[placeholder="New task"]', 'Playwright task');
  await page.click('button:has-text("Add")');
  await expect(page.locator('text=Playwright task')).toBeVisible();

  // toggle the first checkbox
  const cb = page.locator('input[type="checkbox"]').first();
  await cb.click();
  // ensure it persists visually (checked)
  await expect(cb).toBeChecked();
});
