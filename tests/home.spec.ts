import { test, expect } from '@playwright/test';

test('home has title and h1', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Vanshika Maheshwari/);
  await expect(page.locator('h1')).toHaveText('Vanshika Maheshwari');
});
