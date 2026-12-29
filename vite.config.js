import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pageHtml, profiles } from './src/profiles.js';

// GitHub Pages only serves files that exist, so every profile URL needs its own index.html.
const profilePages = {
  name: 'profile-pages',
  apply: 'build',
  closeBundle() {
    // Full-size portrait originals (32 MB). The site uses the small crop in src/assets/portrait.webp.
    rmSync('build/images', { recursive: true, force: true });
    const html = readFileSync('build/index.html', 'utf8');
    for (const p of profiles) {
      mkdirSync(`build/${p.slug}`, { recursive: true });
      writeFileSync(`build/${p.slug}/index.html`, pageHtml(html, p));
    }
  },
};

export default defineConfig({
  plugins: [react(), profilePages],
  base: '/',
  build: { outDir: 'build' },
});
