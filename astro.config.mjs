import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

// lastmod for each sitemap URL: the newest commit touching the page's own
// source or the shared files whose text and schema appear on every page.
// --first-parent follows main's own history, so a change made on a branch is
// dated when its merge reached main, not when it was committed on the branch.
// A shallow clone can't date files correctly, so it emits no lastmod at all.
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
// Vercel builds from a shallow clone, so try to fetch the rest of the history first.
// Each step is logged with a [sitemap-dates] prefix so the build log shows why
// dates are present or missing.
const say = (...m) => console.log('[sitemap-dates]', ...m);
const fullHistory = (() => {
  say('cwd', process.cwd(), '.git exists:', existsSync('.git'), 'VERCEL_DEEP_CLONE:', process.env.VERCEL_DEEP_CLONE);
  try {
    say('git', git('--version'));
    const shallow = git('rev-parse', '--is-shallow-repository');
    say('shallow:', shallow, 'commits:', git('rev-list', '--count', 'HEAD'));
    if (shallow === 'false') return true;
    say('remotes:', git('remote', '-v').replace(/\/\/[^@/]+@/g, '//***@') || '(none)');
    const fetch = spawnSync('git', ['fetch', '--unshallow'], { encoding: 'utf8', timeout: 30000 });
    say('git fetch --unshallow exit', fetch.status, 'stderr:', (fetch.stderr || '').replace(/\/\/[^@/]+@/g, '//***@').trim() || '(empty)',
      fetch.error ? 'spawn error: ' + fetch.error.message : '');
    const after = git('rev-parse', '--is-shallow-repository');
    say('after unshallow, shallow:', after, 'commits:', git('rev-list', '--count', 'HEAD'));
    if (after !== 'false') say('giving up: the clone is still shallow after the fetch above, so no lastmod dates');
    return after === 'false';
  } catch (e) {
    say('giving up, no lastmod dates: git failed:', String(e && (e.stderr || e.message) || e).trim());
    return false;
  }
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
  try { return git('log', '-1', '--first-parent', '--format=%cI', '--', ...own, ...SHARED) || undefined; } catch (e) {
    say('no date for', url, String(e && (e.stderr || e.message) || e).trim());
    return undefined;
  }
}
if (fullHistory) say('sample: / ->', lastmod('https://cumulusdigital.co.uk/'), '| /terms-conditions/ ->', lastmod('https://cumulusdigital.co.uk/terms-conditions/'));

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
