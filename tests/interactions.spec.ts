import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => { await page.goto('/'); });

test('tabs: only the selected panel shows; arrow keys switch', async ({ page }) => {
  const projects = page.getByRole('tab', { name: /Projects/ });
  const beyond = page.getByRole('tab', { name: /Beyond code/ });
  await expect(page.locator('#panel-beyond')).toBeHidden();
  await projects.focus();
  await page.keyboard.press('ArrowRight');
  await expect(beyond).toHaveAttribute('aria-selected', 'true');
  await expect(beyond).toBeFocused();
  await expect(page.locator('#panel-projects')).toBeHidden();
  await expect(page.getByText('tdh.txt — Notepad')).toBeVisible();
  await page.keyboard.press('Home');
  await expect(projects).toHaveAttribute('aria-selected', 'true');
});

test('case file opens on card click, Esc closes, focus returns', async ({ page }) => {
  const card = page.locator('a[data-casefile="metrogo"]');
  await card.click();
  const dlg = page.getByRole('dialog', { name: 'MetroGo — case file' });
  await expect(dlg).toBeVisible();
  await expect(page).toHaveURL(/\/$/);
  await page.keyboard.press('Escape');
  await expect(dlg).toBeHidden();
  await expect(card).toBeFocused();
});

test('case file full-page control links to the project page', async ({ page }) => {
  await page.locator('a[data-casefile="metrogo"]').click();
  const dlg = page.getByRole('dialog', { name: 'MetroGo — case file' });
  await expect(dlg.getByRole('link', { name: 'Open full page' })).toHaveAttribute('href', '/projects/metrogo/');
  await dlg.getByRole('button', { name: 'Close case file' }).click();
  await expect(dlg).toBeHidden();
});

test('case file index scrolls inside the dialog only; reopen starts at top', async ({ page }) => {
  await page.locator('a[data-casefile="metrogo"]').click();
  const dlg = page.getByRole('dialog', { name: 'MetroGo — case file' });
  await expect(dlg).toBeVisible();
  const y0 = await page.evaluate(() => window.scrollY); // read after the click, which scrolls the card into view
  await dlg.getByRole('navigation').getByRole('link', { name: 'Testing' }).click();
  const content = dlg.locator('[data-casefile-content]');
  await expect.poll(() => content.evaluate((e) => e.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(y0);
  await page.keyboard.press('Escape');
  await page.locator('a[data-casefile="metrogo"]').click();
  expect(await content.evaluate((e) => e.scrollTop)).toBe(0);
});

test('skill tile toggles its window', async ({ page }) => {
  const py = page.locator('button.skill[data-name="Python"]');
  await py.click({ force: true }); // tiles drift forever, so skip the "stable" wait
  await expect(py).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-skillwin]')).toContainText('Used in: Student Root');
  await expect(page.locator('[data-skillfile]')).toHaveText('python.lnk');
  await py.click({ force: true }); // tiles drift forever, so skip the "stable" wait
  await expect(py).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('[data-skillwin]')).toBeHidden();
});

test('Esc closes the skill window and returns focus to the tile', async ({ page }) => {
  const c = page.locator('button.skill[data-name="C"]');
  await c.click({ force: true });
  await expect(page.locator('[data-skillwin]')).toBeVisible();
  await expect(page.locator('[data-skillwin]')).not.toContainText('Used in');
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-skillwin]')).toBeHidden();
  await expect(c).toBeFocused();
});

test('star sticker moves 8px with ArrowRight', async ({ page }) => {
  const s = page.locator('[data-sticker]');
  await s.scrollIntoViewIfNeeded();
  const a = (await s.boundingBox())!;
  await s.focus();
  await page.keyboard.press('ArrowRight');
  const b = (await s.boundingBox())!;
  expect(Math.round(b.x - a.x)).toBe(8);
});
