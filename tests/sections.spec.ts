import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home has no axe violations', async ({ page }) => {
  await page.goto('/');
  const r = await new AxeBuilder({ page }).analyze();
  expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
});

test('folder tab counts come from content', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('tab', { name: /Projects \(2\)/ })).toBeVisible();
  await expect(page.getByRole('tab', { name: /Beyond code \(3\)/ })).toBeVisible();
});

test('toolkit shows 22 logos and 3 text tiles', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#skills img')).toHaveCount(22);
  await expect(page.locator('#skills .mark')).toHaveText(['C', '{ }', 'SQL']);
});

test('no phone in page HTML, no footer strip or mockup notes', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  const text = await page.locator('body').innerText();
  expect(text).not.toContain('9058225855');
  expect(text).not.toMatch(/Mockup|Digital Universe · 2026|booting|0\d \//);
});

test('contact links are the real ones', async ({ page }) => {
  await page.goto('/');
  const c = page.locator('#contact');
  await expect(c.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/Vanshi1107');
  await expect(c.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', 'https://www.linkedin.com/in/vanshika-maheshwari-9a6504');
  await expect(c.getByRole('link', { name: /Email/ })).toHaveAttribute('href', 'mailto:vanshika.maheshwari1107@gmail.com');
});

test('no horizontal page scroll at 375px', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(sw).toBeLessThanOrEqual(375);
});

test('reduced motion stops every animation', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
  expect(running).toBe(0);
  await ctx.close();
});

test('about text is the owner-approved paragraph', async ({ page }) => {
  await page.goto('/');
  const paras = page.locator('#about .paras p');
  await expect(paras).toHaveText([
    "I'm Vanshika, a Computer Science student at Graphic Era University. Most of my time goes into learning, working on projects and exploring different areas of technology. I'm particularly interested in AI and software development, and I'm still discovering where I want to take that interest.",
  ]);
});

test('about has no cousins quote', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#about')).not.toContainText('cousins');
});

test('Resume buttons in nav and contact open the PDF', async ({ page, request }) => {
  await page.goto('/');
  const links = page.getByRole('link', { name: /Resume/ });
  await expect(links).toHaveCount(2);
  for (const l of await links.all()) await expect(l).toHaveAttribute('href', '/Vanshika-Maheshwari-Resume.pdf');
  const res = await request.get('/Vanshika-Maheshwari-Resume.pdf');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('pdf');
});
