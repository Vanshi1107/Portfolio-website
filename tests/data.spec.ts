import { test, expect } from '@playwright/test';
import { existsSync } from 'node:fs';
import { groups } from '../src/data/skills';
import { site } from '../src/data/site';

test('skills data: 7 groups, 25 tools, one logo or mark each', () => {
  expect(groups).toHaveLength(7);
  const tools = groups.flatMap((g) => g.tools);
  expect(tools).toHaveLength(25);
  for (const t of tools) expect(Boolean(t.logo) !== Boolean(t.mark)).toBe(true);
  const marks = Object.fromEntries(tools.filter((t) => t.mark).map((t) => [t.name, t.mark]));
  expect(marks).toEqual({ C: 'C', SQL: 'SQL', 'REST APIs': '{ }' });
  for (const t of tools.filter((t) => t.logo)) expect(existsSync(`public/logos/${t.logo}`), t.logo).toBe(true);
});

test('site data: no phone in site links; resume points at the PDF', () => {
  expect(site.resumeUrl).toBe('/Vanshika-Maheshwari-Resume.pdf');
  expect(existsSync('public/Vanshika-Maheshwari-Resume.pdf')).toBe(true);
  expect(JSON.stringify(site)).not.toMatch(/9058225855|tel:/);
});
