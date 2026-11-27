// Shared by content.config.ts, site.ts and astro.config.mjs (plain data, no Astro imports).
export const TAG_SLUGS = ['art-and-dpi', 'colors-and-screen-printing', 'embroidery', 'dtf', 'quoting-and-running-a-shop'] as const;
export type TagSlug = (typeof TAG_SLUGS)[number];
export const TAGS: Record<TagSlug, { name: string; intro: string; description: string }> = {
  'art-and-dpi': { name: 'Art & DPI', description: 'Guides to checking art for print: real DPI at the printed size, pixel sizes for shirt placements, and when you need a vector.', intro: 'Checking whether a file will print sharply is about pixels at the printed size, not the DPI number saved in the file. These guides cover 300 DPI at print size, typical shirt placements, fixing low-res art, and when a vector is worth getting.' },
  'colors-and-screen-printing': { name: 'Colors & screen printing', description: 'Guides to counting screen-print ink colors, underbases on dark shirts, and previewing a design with fewer inks.', intro: 'Screen printing charges per color, and a file often contains more shades than you can see. These guides explain how to count inks, what underbases and halftones mean, and how to preview a design with fewer colors. Every count is an estimate the shop confirms on proof.' },
  embroidery: { name: 'Embroidery', description: 'Guides to preparing logos for embroidery: file formats, typical sizes, and stitch-count estimates the shop confirms.', intro: 'You send a vector or a high-res logo; the shop digitizes it into a stitch file. These guides cover file formats, typical logo sizes, and the stitch-count range OKtoPress can estimate, which the shop confirms after setting up the design.' },
  dtf: { name: 'DTF', description: 'Guides to DTF transfer files: transparent backgrounds, soft shadows, and line thickness at the printed size.', intro: 'DTF transfers have their own file rules: a transparent background, no soft shadows, and lines that are thick enough at the print size. These guides map each rule to a check the art checker actually runs.' },
  'quoting-and-running-a-shop': { name: 'Quoting & running a shop', description: 'Guides for print shop owners on quote forms, art approvals, and artwork requirements on your own website.', intro: 'These guides are for shop owners. They cover putting a quote form on your own website, signed art approvals, and artwork-requirement pages, using OKtoPress alongside the shop software you already have.' },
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
