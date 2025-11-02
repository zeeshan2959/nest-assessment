import { test, expect } from '@playwright/test';

test('contacts search, sort and pagination', async ({ page }) => {
  await page.goto('/contacts');
  await expect(page.locator('text=Contacts')).toBeVisible();

  // search for an email that exists in dataset (user0@example.com)
  await page.fill('input[aria-label="Search contacts"]', 'user0@example.com');
  await page.waitForTimeout(500);
  await expect(page.locator('text=user0@example.com')).toBeVisible();

  // change sort to company
  await page.selectOption('select', 'company');
  await page.waitForTimeout(300);
  await expect(page.locator('select')).toHaveValue('company');

  // pagination: click next if available
  const next = page.locator('button:has-text("Next")');
  if (await next.isEnabled()) {
    await next.click();
    await expect(page.locator('text=Page')).toBeVisible();
  }
});
