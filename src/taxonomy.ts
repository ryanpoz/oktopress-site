// Shared by content.config.ts, site.ts and astro.config.mjs (plain data, no Astro imports).
export const TAG_SLUGS = ['art-and-dpi', 'colors-and-screen-printing', 'embroidery', 'dtf', 'quoting-and-running-a-shop'] as const;
export type TagSlug = (typeof TAG_SLUGS)[number];
export const TAGS: Record<TagSlug, { name: string; intro: string; description: string }> = {
  'art-and-dpi': { name: 'Art & DPI', description: 'Guides to checking art for print: real DPI at the printed size and the pixels a shirt print needs.', intro: 'Whether a file prints sharply depends on its pixels at the printed size, not the DPI number saved in the file. Start with how much resolution a shirt print needs, then check your own art with the free checker.' },
  'colors-and-screen-printing': { name: 'Colors & screen printing', description: 'Guides to counting screen-print ink colors and when a dark shirt needs a white underbase.', intro: 'Screen printing puts down one ink per screen, so the number of colors in a design affects setup. Start with how to count the colors in your design and when a dark shirt needs an underbase. Your shop confirms the final count on the proof.' },
  embroidery: { name: 'Embroidery', description: 'Embroidery guides from OKtoPress.', intro: 'Embroidery turns your logo into a stitch file that the shop sets up and confirms.' },
  dtf: { name: 'DTF', description: 'DTF guides from OKtoPress.', intro: 'DTF prints your design onto a film transfer that is heat-pressed onto the garment.' },
  'quoting-and-running-a-shop': { name: 'Quoting & running a shop', description: 'Guides for print shop owners on putting a quote form on your own website and what it should ask.', intro: 'For shop owners: what a quote form on your own website should ask, and how an instant price range or a quote request fits alongside the shop software you already use.' },
};
// Guide filenames may not use these (they are tag pages at /guides/{tag}).
export const RESERVED_SLUGS: readonly string[] = TAG_SLUGS;

export const TOOL_SLUGS = ['dpi-checker', 'pixels-to-inches', 'embroidery-pricing-calculator', 'vector-checker', 't-shirt-print-size-guide'] as const;
export type ToolSlug = (typeof TOOL_SLUGS)[number];
// live: a page exists in this build. Planned tools show as "Coming" with /dpi-checker as the interim link.
export const TOOLS: Record<ToolSlug, { name: string; blurb: string; live: boolean }> = {
  'dpi-checker': { name: 'Free DPI and ink color checker', blurb: 'Upload art and see its DPI at print size, ink colors and fixes.', live: true },
  'pixels-to-inches': { name: 'Pixels to inches calculator', blurb: 'How big your image can print at 300 or 150 DPI.', live: true },
  'embroidery-pricing-calculator': { name: 'Embroidery pricing calculator', blurb: 'Price embroidery by stitch count.', live: false },
  'vector-checker': { name: 'Vector file checker', blurb: 'Check whether a file is true vector art.', live: false },
  't-shirt-print-size-guide': { name: 'Shirt print size and placement guide', blurb: 'Typical print sizes and placements.', live: false },
};
