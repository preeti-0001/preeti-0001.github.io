import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { pageHtml, profileFor, profiles } from './profiles';
import { projects } from './data';

const html = readFileSync('index.html', 'utf8');

test.each(profiles.map((p) => [p.slug, p]))('/%s/ is complete', (slug, p) => {
  expect(existsSync(`public/resumes/${p.resume}`)).toBe(true);
  expect(existsSync(`public/og/${slug}.png`)).toBe(true);
  p.first.forEach((id) => expect(projects).toHaveProperty(id));
  expect(new Set(p.first).size).toBe(p.first.length);
  const page = pageHtml(html, p);
  expect(page).toContain(`href="https://preeti-0001.github.io/${slug}/"`);
  expect(page).toContain(`/og/${slug}.png`);
});

test('paths pick the right profile', () => {
  expect(profileFor('/embedded/').slug).toBe('embedded');
  expect(profileFor('/embedded').slug).toBe('embedded');
  expect(profileFor('/').slug).toBe('robotics');
  expect(profileFor('/nonsense/').slug).toBe('robotics');
});
