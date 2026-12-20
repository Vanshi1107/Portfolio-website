import { test, expect } from '@playwright/test';

test('sticker cannot push the page sideways at 375px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const s = page.locator('[data-sticker]');
  await s.focus();
  for (let i = 0; i < 20; i++) await page.keyboard.press('Shift+ArrowRight');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test('mobile case file has one scroll area, not two', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto('/');
  await page.locator('a[data-casefile="metrogo"]').click();
  const dlg = page.locator('dialog[open]');
  await expect(dlg).toBeVisible();
  const [sh, ch] = await dlg.evaluate((d) => [d.scrollHeight, d.clientHeight]);
  expect(sh).toBeLessThanOrEqual(ch);
});

test('Esc elsewhere closes the skill window without moving focus', async ({ page }) => {
  await page.goto('/');
  await page.locator('button.skill[data-name="Python"]').click({ force: true });
  const gh = page.locator('#contact').getByRole('link', { name: /GitHub/ });
  await gh.focus();
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-skillwin]')).toBeHidden();
  await expect(gh).toBeFocused();
});

test('one Esc with a case file open closes only the case file', async ({ page }) => {
  await page.goto('/');
  await page.locator('button.skill[data-name="Python"]').click({ force: true });
  await page.locator('a[data-casefile="metrogo"]').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(page.locator('[data-skillwin]')).toBeVisible();
});

test('dragging a text selection out to the backdrop keeps the case file open', async ({ page }) => {
  await page.goto('/');
  await page.locator('a[data-casefile="metrogo"]').click();
  const p = page.locator('dialog[open] [data-casefile-content] p').first();
  const b = (await p.boundingBox())!;
  await page.mouse.move(b.x + 10, b.y + 5);
  await page.mouse.down();
  await page.mouse.move(5, 5, { steps: 5 });
  await page.mouse.up();
  await expect(page.locator('dialog[open]')).toHaveCount(1);
});
