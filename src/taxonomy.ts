// Shared by content.config.ts, site.ts and astro.config.mjs (plain data, no Astro imports).
export const TAG_SLUGS = ['art-and-dpi', 'colors-and-screen-printing', 'embroidery', 'placement', 'dtf', 'quoting-and-running-a-shop'] as const;
export type TagSlug = (typeof TAG_SLUGS)[number];
export const TAGS: Record<TagSlug, { name: string; intro: string; description: string }> = {
  'art-and-dpi': { name: 'Art & DPI', description: 'Guides to checking art for print: real DPI at the printed size and the pixels a shirt print needs.', intro: 'Whether a file prints sharply depends on its pixels at the printed size, not the DPI number saved in the file. Start with how much resolution a shirt print needs, then check your own art with the free checker.' },
  'colors-and-screen-printing': { name: 'Colors & screen printing', description: 'Guides to counting screen-print ink colors and when a dark shirt needs a white underbase.', intro: 'Screen printing puts down one ink per screen, so the number of colors in a design affects setup. Start with how to count the colors in your design and when a dark shirt needs an underbase. Your shop confirms the final count on the proof.' },
  embroidery: { name: 'Embroidery', description: 'Guides on pricing embroidery, estimating stitch count, the files digitizers need, and how placement and hoop size limit a design.', intro: 'Embroidery is priced by stitches, and a logo has to be digitized into a stitch file before it can be sewn. These guides cover pricing, stitch-count estimates, the files digitizers need, and how placement and hoop size limit a design. Every stitch count is an estimate the shop confirms after setting up the design.' },
  placement: { name: 'Placement', description: 'Guides to typical logo sizes and placements, and the limits hoop size and lettering height set.', intro: 'Logos are usually sized by placement — left chest, sleeve, front or back — with extra limits for embroidery from hoop size and how small thread can sew. Use typical widths as a starting point, then confirm with the shop.' },
  dtf: { name: 'DTF', description: 'Guides on DTF artwork setup, transfer sizes, how DTF compares with screen printing and DTG, and how gang sheets work.', intro: 'DTF prints your design onto a film transfer that is heat-pressed onto the garment. These guides cover how to set up the artwork, what size the transfer should be, how DTF compares with screen printing and DTG, and how gang sheets work. A transfer is the size of the print it becomes, and the shop confirms the file on the proof.' },
  'quoting-and-running-a-shop': { name: 'Quoting & running a shop', description: 'Guides for print shop owners on putting a quote form on your own website and what it should ask.', intro: 'For shop owners: what a quote form on your own website should ask, and how an instant price range or a quote request fits alongside the shop software you already use.' },
};
// Guide filenames may not use these (they are tag pages at /guides/{tag}).
export const RESERVED_SLUGS: readonly string[] = TAG_SLUGS;

export const TOOL_SLUGS = ['dpi-checker', 'pixels-to-inches', 'embroidery-pricing-calculator', 'vector-checker', 't-shirt-print-size-guide', 'dtf-checker', 'screen-print-color-counter'] as const;
export type ToolSlug = (typeof TOOL_SLUGS)[number];
// live: a page exists in this build. Planned tools stay in this list but are hidden from the hub and related-tools boxes until they are live.
export const TOOLS: Record<ToolSlug, { name: string; blurb: string; live: boolean }> = {
  'dpi-checker': { name: 'Free DPI and ink color checker', blurb: 'Upload art and see its DPI at print size, ink colors and fixes.', live: true },
  'pixels-to-inches': { name: 'Pixels to inches calculator', blurb: 'How big your image can print at 300 or 150 DPI.', live: true },
  'embroidery-pricing-calculator': { name: 'Embroidery stitch count and pricing calculator', blurb: 'Estimate a stitch range from a logo, or enter a stitch count, and price it with your rate per 1,000 stitches.', live: true },
  'vector-checker': { name: 'Vector file checker', blurb: 'Check whether a file is true vector art.', live: false },
  't-shirt-print-size-guide': { name: 'Shirt print size and placement guide', blurb: 'Typical print sizes and placements by shirt size, with the pixels needed at 300 DPI.', live: true },
  'dtf-checker': { name: 'DTF artwork checker', blurb: 'Check a DTF file at the transfer size for a transparent background, soft shadows, DPI, gang sheet fit and thin lines.', live: true },
  'screen-print-color-counter': { name: 'Screen print color counter', blurb: 'Estimate the ink colors and screens a screen print needs, with the underbase for dark shirts, and flag gradients and close shades.', live: true },
};
