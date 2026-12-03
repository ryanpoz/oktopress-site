import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Tag pages (/guides/{tag}) are listed only once a published guide uses the tag; until then they are
// "noindex, follow" (see src/pages/guides/[slug].astro). Read the guides' front matter here to match.
const TAG_SLUGS = ['art-and-dpi', 'colors-and-screen-printing', 'embroidery', 'placement', 'dtf', 'quoting-and-running-a-shop'];
const dir = new URL('./src/content/guides/', import.meta.url);
const fm = readdirSync(dir).filter((f) => /^[^_].*\.mdx?$/.test(f)).map((f) => readFileSync(new URL(f, dir), 'utf8').split('---')[1] || '');
const published = fm.filter((t) => !/^draft:\s*true/m.test(t));
const liveTags = new Set(published.map((t) => (t.match(/^tag:\s*["']?([\w-]+)/m) || [])[1]).filter(Boolean));
const drafts = new Set(readdirSync(dir).filter((f) => /^[^_].*\.mdx?$/.test(f) && /^draft:\s*true/m.test(readFileSync(new URL(f, dir), 'utf8').split('---')[1] || '')).map((f) => '/guides/' + f.replace(/\.mdx?$/, '')));

export default defineConfig({
  site: 'https://www.oktopress.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx(), sitemap({
    filter: (page) => {
      const p = new URL(page).pathname.replace(/\/$/, '');
      if (p === '/404' || p === '/blog' || p.startsWith('/blog/') || p === '/features' || p === '/how-it-works' || p === '/embed-test' || drafts.has(p)) return false;
      const m = p.match(/^\/guides\/([\w-]+)$/);
      if (m && TAG_SLUGS.includes(m[1])) return liveTags.has(m[1]);
      return true;
    },
  })],
});
