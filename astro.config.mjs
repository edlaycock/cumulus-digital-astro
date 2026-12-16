import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

// lastmod for each sitemap URL: the newest commit touching the page's own
// source or the shared files whose text and schema appear on every page.
// A shallow clone can't date files correctly, so it emits no lastmod at all.
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
// Vercel builds from a shallow clone, so try to fetch the rest of the history first.
const fullHistory = (() => {
  try {
    if (git('rev-parse', '--is-shallow-repository') === 'false') return true;
    git('fetch', '--unshallow', '--quiet');
    return git('rev-parse', '--is-shallow-repository') === 'false';
  } catch { return false; }
})();
const SHARED = ['src/layouts/BaseLayout.astro', 'src/components/Footer.astro', 'src/consts.ts'];
function sourcesFor(path) {
  const p = path.replace(/^\/|\/$/g, '');
  if (!p) return ['src/pages/index.astro'];
  const work = p.match(/^work\/([^/]+)$/);
  if (work) return ['src/content/work/' + work[1] + '.md', 'src/pages/work/[slug].astro'];
  return [
    'src/pages/' + p + '.astro', 'src/pages/' + p + '.md',
    'src/pages/' + p + '/index.astro', 'src/pages/' + p + '/index.md',
    'src/content/blog/' + p + '.md',
  ].filter(existsSync);
}
function lastmod(url) {
  if (!fullHistory) return undefined;
  const own = sourcesFor(new URL(url).pathname);
  if (!own.length) return undefined;
  try { return git('log', '-1', '--format=%cI', '--', ...own, ...SHARED) || undefined; } catch { return undefined; }
}

export default defineConfig({
  site: 'https://cumulusdigital.co.uk',
  // /home-2/ is an unlinked design concept — keep it out of the sitemap
  integrations: [react(), sitemap({
    filter: (page) => !page.includes('/home-2'),
    serialize: (item) => ({ ...item, lastmod: lastmod(item.url) }),
  })],
  trailingSlash: 'ignore',
  // Legacy WordPress URLs are 301-redirected in vercel.json — real server
  // redirects carry SEO equity, where Astro's static stubs only meta-refresh.
  // Each source is listed with and without its trailing slash: Vercel matches
  // a source exactly, and every old WordPress URL ended in a slash.
});
