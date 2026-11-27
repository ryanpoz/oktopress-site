// JSON-LD helpers shared by the guides hub, tag pages and guide pages.
const SITE_URL = 'https://www.oktopress.com';
export const crumbsLd = (items: { name: string; href?: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(c.href ? { item: new URL(c.href, SITE_URL).href } : {}) })),
});
export const collectionLd = (name: string, url: string, description: string, items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'CollectionPage', name, url, description,
  isPartOf: { '@type': 'WebSite', name: 'OKtoPress', url: SITE_URL },
  mainEntity: { '@type': 'ItemList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: new URL(it.url, SITE_URL).href, name: it.name })) },
});
export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
