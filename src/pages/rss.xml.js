import rss from '@astrojs/rss';
import { getGuides, tagName, SITE } from '../site';
export async function GET(context) {
  const guides = await getGuides();
  return rss({ title: 'OKtoPress guides', description: SITE.description, site: context.site, trailingSlash: false,
    items: guides.map((g) => ({ title: g.data.title, description: g.data.summary, pubDate: g.data.updatedDate ?? g.data.pubDate, link: `/guides/${g.id}`, categories: [tagName(g.data.tag)] })) });
}
