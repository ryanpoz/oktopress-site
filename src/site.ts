// App base URL (accounts, checker, API). Override at build time with PUBLIC_APP_BASE_URL.
export const APP_BASE_URL = ((import.meta.env.PUBLIC_APP_BASE_URL as string | undefined) || 'https://app.oktopress.com').replace(/\/$/, '');
export const SITE = { url: 'https://www.oktopress.com', name: 'OKtoPress', app: APP_BASE_URL, checker: APP_BASE_URL,
  login: APP_BASE_URL + '/login', signup: APP_BASE_URL + '/signup',
  demo: APP_BASE_URL + '/c/demo',
  description: 'OKtoPress turns your print shop website into a quote machine: art checks, leads, quotes, signed proof approvals and deposits, alongside your existing shop software.' };
import { getCollection, type CollectionEntry } from 'astro:content';
import { TAGS, TAG_SLUGS, RESERVED_SLUGS, TOOLS, type TagSlug, type ToolSlug } from './taxonomy';
export { TAGS, TAG_SLUGS, TOOLS };
export type Guide = CollectionEntry<'guides'>;

/** Published guides and articles (drafts only in dev). Fails the build if a filename is a reserved tag slug. */
export const getGuides = async (): Promise<Guide[]> => {
  const all = await getCollection('guides', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  for (const g of all) if (RESERVED_SLUGS.includes(g.id)) throw new Error(`Guide filename "${g.id}" is reserved for a tag page`);
  return all.sort(byUpdated);
};
export const lastDate = (g: Guide) => g.data.updatedDate ?? g.data.pubDate;
export const byUpdated = (a: Guide, b: Guide) =>
  lastDate(b).valueOf() - lastDate(a).valueOf() || b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id);
export const startHere = (gs: Guide[]) => gs.filter((g) => g.data.pillar && !g.data.draft).sort((a, b) => (a.data.startHereOrder ?? 9) - (b.data.startHereOrder ?? 9));
/** A tag page is indexable once it has its unique intro and at least one published guide. */
export const isTagIndexable = (tag: TagSlug, gs: Guide[]) => Boolean(TAGS[tag].intro) && gs.some((g) => g.data.tag === tag && !g.data.draft);
export const tagName = (t: TagSlug) => TAGS[t].name;
/** Live tools link to themselves; planned ones fall back to the checker. */
export const toolHref = (t: ToolSlug, src: string) => `/${TOOLS[t].live ? t : 'dpi-checker'}?src=${encodeURIComponent(src)}`;
export const guidesForTool = (t: ToolSlug, gs: Guide[]) => gs.filter((g) => g.data.relatedTools.includes(t));

export const readingTime = (t = '') => Math.max(1, Math.round(t.replace(/<[^>]+>/g, ' ').replace(/\[(\d+)\]/g, '').split(/\s+/).filter(Boolean).length / 220));
export const fmt = (d: Date) => d.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Cover image variants (see content.config.ts `cover`).
export const COVER_W = 1200, COVER_H = 675;
export const coverSmall = (src: string) => src.replace(/\.webp$/, '-640.webp');
export const coverShare = (src: string) => src.replace(/\.webp$/, '.jpg');
