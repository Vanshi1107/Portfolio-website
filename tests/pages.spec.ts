import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = [
  { url: '/projects/metrogo/', title: 'MetroGo', headings: ['Overview', 'Problem', 'Features', 'Tech stack', 'Architecture', 'Key decision', 'My contribution', 'Testing', 'Results & limitations', 'Links'] },
  { url: '/projects/student-root/', title: 'Student Root', headings: ['Overview', 'Problem', 'Features', 'Tech stack', 'Architecture', 'Key decision', 'My contribution', 'Results & limitations', 'Links'] },
];

for (const p of PAGES) {
  test(`${p.title} page: sections, back link, no axe violations`, async ({ page }) => {
    await page.goto(p.url);
    await expect(page.locator('h1')).toHaveText(p.title);
    await expect(page.locator('main h2')).toHaveText(p.headings);
    await expect(page.getByRole('link', { name: /Back to all work/ })).toHaveAttribute('href', '/#projects');
    await expect(page).toHaveTitle(new RegExp(p.title));
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.map((v) => v.id)).toEqual([]);
  });
}

test('unknown URL shows the 404 window', async ({ page }) => {
  const res = await page.goto('/nope');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('File not found')).toBeVisible();
  await expect(page.getByRole('link', { name: /Back to home/ })).toHaveAttribute('href', '/');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('cards are links to project pages and both panels show', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#panel-projects')).toBeVisible();
    await expect(page.locator('#panel-beyond')).toBeVisible();
    await page.locator('a[data-casefile="metrogo"]').click();
    await expect(page).toHaveURL(/\/projects\/metrogo\/$/);
  });
});
