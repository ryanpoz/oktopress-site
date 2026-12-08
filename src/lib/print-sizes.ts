// Shirt print sizes and placements for /t-shirt-print-size-guide. Pure data and functions, unit-tested in print-sizes.test.ts
// and shared by the server-rendered chart and the page script, so the chart and the picker can never disagree.
//
// Every number below comes from the published guides listed on the page's Sources note. Nothing is invented:
//  - "adult" figures are the ranges and standard sizes those guides print for adult S-XL T-shirts.
//  - Where guides disagree, `lo`/`hi` span all of them. `typ` is set only when a guide names a standard size and the others agree with it.
//  - "youth" and "xl" (2XL and up) use ScreenPrinting.com's published rule (2026): scale youth down roughly 15-20%, and scale
//    2XL+ up by 15% if needed. Where Stahls' publishes an actual youth size, the youth range is widened to include it.
export const PRINT_DPI = 300;
export const MIN_DPI = 150;
export const YOUTH_SCALE: [number, number] = [0.8, 0.85];
export const XL_SCALE = 1.15;

export type SizeKey = 'youth' | 'adult' | 'xl';
export const SIZE_LABELS: Record<SizeKey, string> = { youth: 'Youth', adult: 'Adult S–XL', xl: 'Adult 2XL and up' };
export const SIZE_KEYS: SizeKey[] = ['youth', 'adult', 'xl'];

/** Source numbers match the numbered Sources list on the page (src/copy/t-shirt-print-size-guide.json). */
export const S = { STAHLS_GUIDE: 1, SP_2026: 2, SP_2024: 3, STAHLS_TIPS: 4, OKP_CHECKER: 5 } as const;

export type Rng = { lo: number; typ?: number; hi: number };
export type Dim = { w: Rng; h: Rng };
export type Placement = {
  id: string; name: string; group: 'Front' | 'Back' | 'Sleeve' | 'Inside the neck';
  adult: Dim;
  /** Youth sizes published by a supplier (Stahls'), as [low, high] inches per side; the derived range is widened to include them. */
  youthPublished?: { w: [number, number]; h: [number, number] };
  scaleYouth: boolean; scaleXl: boolean;
  /** No scaling rule applies and no source gives another size, so the adult size is shown (with the note below). Otherwise there is no size. */
  sameYouth?: boolean; sameXl?: boolean;
  /** Note shown with the adult size, or as the reason there is no size. */
  noteYouth?: string; noteXl?: string;
  /** Position text per garment size, written as the sources give it. */
  from: Record<SizeKey, string>;
  cites: number[]; note?: string;
};

const FRONT_XL = 'About 2.75–3.75 in down from the collar (ScreenPrinting.com’s rule for XXL and larger, instead of 2.5–3 in).';
export const PLACEMENTS: Placement[] = [
  { id: 'left-chest', name: 'Left chest (or right chest)', group: 'Front',
    adult: { w: { lo: 2.5, typ: 3.5, hi: 5 }, h: { lo: 2, hi: 5 } },
    youthPublished: { w: [3.5, 3.5], h: [3.5, 3.5] }, scaleYouth: true, scaleXl: true,
    from: {
      adult: '2.5–3 in down from the collar to the center of the graphic, and 3.5–4 in over from the center seam. Stahls’ measures from the shoulder instead: 4–6 in over from the center and 5.5–8 in down from the shoulder seam (2016 guide) or 7.5–9 in (current tips).',
      youth: 'ScreenPrinting.com gives no separate youth position. Stahls’ lists one left-chest position (4–6 in over from the center, 5.5–8 in down from the shoulder seam) for adult and youth. Test on the smallest size.',
      xl: FRONT_XL + ' Keep it 3.5–4 in over from the center seam.' },
    cites: [S.STAHLS_GUIDE, S.SP_2026, S.SP_2024, S.STAHLS_TIPS], note: 'Under 4 in wide is the usual rule, and many printers prefer 3–3.5 in.' },
  { id: 'pocket', name: 'Pocket', group: 'Front',
    adult: { w: { lo: 3.5, typ: 3.5, hi: 3.5 }, h: { lo: 3.5, typ: 3.5, hi: 3.5 } },
    youthPublished: { w: [3.5, 3.5], h: [3.5, 3.5] }, scaleYouth: false, scaleXl: false, sameXl: true,
    noteXl: 'No source gives a different pocket size for 2XL and up, so the adult size is shown.',
    from: {
      adult: 'Stahls’ groups the pocket with left chest: 4–6 in over from the center and 5.5–8 in down from the shoulder seam. A pocket print sits where the pocket is, so measure the pocket first.',
      youth: 'Same as adult: Stahls’ gives the same 3.5 in pocket size for youth. Measure the pocket first.',
      xl: 'No source gives a separate 2XL+ position. Measure the pocket first.' },
    cites: [S.STAHLS_GUIDE], note: 'Only one source (Stahls’) gives a pocket size, so there is no range.' },
  { id: 'center-chest', name: 'Center chest', group: 'Front',
    adult: { w: { lo: 5, typ: 8.5, hi: 10 }, h: { lo: 4, hi: 8 } },
    scaleYouth: true, scaleXl: true,
    from: {
      adult: '2.5–3 in down from the collar (ScreenPrinting.com). Stahls’ gives 3–3.5 in down for centered designs.',
      youth: '2–3 in down from the collar (Stahls’ gives 2–3 in; ScreenPrinting.com 2–2.5 in to the top of the design).',
      xl: FRONT_XL },
    cites: [S.STAHLS_GUIDE, S.SP_2026, S.SP_2024], note: 'The sources’ width range is 5–10 in: a 5 in area (Stahls’), 6–10 in (2024) and 8.5 in standard (2026).' },
  { id: 'full-front', name: 'Full front', group: 'Front',
    adult: { w: { lo: 11, typ: 11, hi: 12 }, h: { lo: 10, typ: 11, hi: 14 } },
    youthPublished: { w: [8.5, 10.5], h: [8.5, 10.5] }, scaleYouth: true, scaleXl: true,
    from: {
      adult: '3–3.5 in down from the collar (Stahls’ for centered designs; ScreenPrinting.com says 3 in).',
      youth: '2–3 in down from the collar (Stahls’ gives 2–3 in; ScreenPrinting.com 2–2.5 in to the top of the design).',
      xl: FRONT_XL },
    cites: [S.STAHLS_GUIDE, S.SP_2026, S.SP_2024], note: 'Stahls’ lists 12 × 14 in as the maximum imprint area. Its youth sizes are 10.5 in (medium/large) and 8.5 in (small).' },
  { id: 'oversized-front', name: 'Oversized front', group: 'Front',
    adult: { w: { lo: 12, hi: 15 }, h: { lo: 11, hi: 16 } },
    scaleYouth: false, scaleXl: false,
    noteYouth: 'No source gives an oversized-front size for youth.', noteXl: 'No source gives a separate oversized-front size for 2XL and up.',
    from: {
      adult: 'The sources give no separate position for oversized prints. A full front starts 3 in down from the collar.',
      youth: 'No source gives a youth position for oversized prints.',
      xl: 'No source gives a 2XL+ position for oversized prints.' },
    cites: [S.SP_2026, S.SP_2024], note: 'ScreenPrinting.com’s 2024 guide gives 12–15 in wide. Its 2026 guide says up to 12 in wide and 11–16 in tall for oversized retail prints.' },
  { id: 'back-collar', name: 'Nape (back collar)', group: 'Back',
    adult: { w: { lo: 1, typ: 2.5, hi: 3 }, h: { lo: 1, typ: 2.5, hi: 3 } },
    scaleYouth: false, scaleXl: false, sameYouth: true, sameXl: true,
    noteYouth: 'No source gives a different nape size for youth, so the adult size is shown.', noteXl: 'No source gives a different nape size for 2XL and up, so the adult size is shown.',
    from: { adult: 'Centered, 1–2 in below the rear collar seam.', youth: 'No separate youth position is given. Centered below the rear collar seam.', xl: 'No separate 2XL+ position is given. Centered below the rear collar seam.' },
    cites: [S.SP_2026, S.SP_2024], note: '2.5 × 2.5 in standard, or up to 3 × 3 in, for a small logo or icon.' },
  { id: 'upper-back', name: 'Upper back (yoke)', group: 'Back',
    adult: { w: { lo: 10, typ: 12, hi: 14 }, h: { lo: 1, typ: 4, hi: 6 } },
    scaleYouth: true, scaleXl: true,
    from: { adult: 'Centered, 4 in down from the rear collar line (ScreenPrinting.com).', youth: 'No separate youth position is given. Start from the adult figure and test on the smallest size.', xl: 'No separate 2XL+ position is given. Start from the adult figure.' },
    cites: [S.SP_2026, S.SP_2024], note: 'Stahls’ lists a yoke and an upper back or “billboard” print as placement options but gives no size.' },
  { id: 'full-back', name: 'Full back', group: 'Back',
    adult: { w: { lo: 10, typ: 12, hi: 14 }, h: { lo: 6, typ: 14, hi: 16 } },
    scaleYouth: true, scaleXl: true,
    from: { adult: '3–4 in down from the collar line (ScreenPrinting.com).', youth: 'No separate youth position is given. Start from the adult 3–4 in and test on the smallest size.', xl: 'No separate 2XL+ position is given. Start from the adult 3–4 in.' },
    cites: [S.STAHLS_GUIDE, S.SP_2026, S.SP_2024], note: 'The 2026 guide gives 12 × 14 in standard and up to 13 × 16 in for oversized. Stahls’ lists 12 × 14 in as the maximum area.' },
  { id: 'sleeve', name: 'Short sleeve', group: 'Sleeve',
    adult: { w: { lo: 1, typ: 2.5, hi: 4 }, h: { lo: 1, typ: 1, hi: 4 } },
    scaleYouth: true, scaleXl: true,
    from: { adult: 'Centered on the sleeve, about 1 in above the bottom hem. For long sleeves, stop about 3.5 in above the cuff (up to 2.5 in wide and 14 in long).', youth: 'No separate youth position is given. Test on the smallest size, since the sleeve may not load the same way.', xl: 'No separate 2XL+ position is given. Centered on the sleeve, about 1 in above the hem.' },
    cites: [S.STAHLS_GUIDE, S.SP_2026, S.SP_2024], note: 'Stahls’ lists a 3.5 × 3.5 in sleeve imprint area. The 2024 guide says to keep a sleeve print no wider than 3 in.' },
  { id: 'neck-label', name: 'Neck label (inside)', group: 'Inside the neck',
    adult: { w: { lo: 2, typ: 2, hi: 3.5 }, h: { lo: 2, typ: 2, hi: 3 } },
    scaleYouth: false, scaleXl: false, sameYouth: true, sameXl: true,
    noteYouth: 'No source gives a different neck-label size for youth. It has to fit the tag area, so the adult size is shown.', noteXl: 'No source gives a different neck-label size for 2XL and up, so the adult size is shown.',
    from: { adult: 'Centered inside the shirt, just below the collar seam line, after the manufacturer’s tag is removed.', youth: 'Same as adult. Centered inside, just below the collar seam line.', xl: 'Same as adult. Centered inside, just below the collar seam line.' },
    cites: [S.SP_2026, S.SP_2024], note: '2 × 2 in, or up to 3 × 3 in (2026). The 2024 guide says no wider than 3–3.5 in so it fits the tag area.' },
];
export const placementById = (id: string) => PLACEMENTS.find((p) => p.id === id);

export const round = (n: number, dp = 1) => Math.round((n + Number.EPSILON) * 10 ** dp) / 10 ** dp;
export const fmt = (n: number) => String(round(n, 2));
export const pxFor = (inches: number, dpi: number) => Math.ceil(round(inches * dpi, 6));
export const fmtPx = (n: number) => n.toLocaleString('en-US');

export type Span = { lo: number; typ?: number; hi: number };
export type Size = { ok: true; w: Span; h: Span; derived: boolean; published: boolean } | { ok: false; reason: string };

function scale(r: Rng, size: 'youth' | 'xl', pub?: [number, number]): Span {
  if (size === 'youth') {
    const lo = round((r.typ ?? r.lo) * YOUTH_SCALE[0]);
    const hi = round((r.typ ?? r.hi) * YOUTH_SCALE[1]);
    return { lo: pub ? Math.min(lo, pub[0]) : lo, hi: pub ? Math.max(hi, pub[1]) : hi };
  }
  return { lo: round(r.typ ?? r.lo), hi: round((r.typ ?? r.hi) * XL_SCALE) };
}

/** Print size for a placement and garment size, or the reason there is none. */
export function sizeFor(p: Placement, size: SizeKey): Size {
  if (size === 'adult') return { ok: true, w: { ...p.adult.w }, h: { ...p.adult.h }, derived: false, published: true };
  if (size === 'youth') {
    if (p.scaleYouth) return { ok: true, w: scale(p.adult.w, 'youth', p.youthPublished?.w), h: scale(p.adult.h, 'youth', p.youthPublished?.h), derived: true, published: Boolean(p.youthPublished) };
    if (p.youthPublished || p.sameYouth) return { ok: true, w: { ...p.adult.w }, h: { ...p.adult.h }, derived: false, published: true };
    return { ok: false, reason: p.noteYouth ?? 'No source gives a youth size for this placement.' };
  }
  if (p.scaleXl) return { ok: true, w: scale(p.adult.w, 'xl'), h: scale(p.adult.h, 'xl'), derived: true, published: false };
  if (p.sameXl) return { ok: true, w: { ...p.adult.w }, h: { ...p.adult.h }, derived: false, published: true };
  return { ok: false, reason: p.noteXl ?? 'No source gives a 2XL+ size for this placement.' };
}

export const spanText = (s: Span) => (s.lo === s.hi ? `${fmt(s.lo)} in` : `${fmt(s.lo)}–${fmt(s.hi)} in`);
/** Range cell for the chart: "11–12 × 10–14 in". */
export function sizeCell(sz: Size): string {
  if (!sz.ok) return '—';
  const part = (s: Span) => (s.lo === s.hi ? fmt(s.lo) : `${fmt(s.lo)}–${fmt(s.hi)}`);
  return `${part(sz.w)} × ${part(sz.h)} in`;
}
/** Typical size line for the chart (adult only, where a source names one). */
export function typicalCell(sz: Size): string {
  if (!sz.ok || sz.w.typ === undefined) return '';
  return sz.h.typ === undefined ? `${fmt(sz.w.typ)} in wide` : `${fmt(sz.w.typ)} × ${fmt(sz.h.typ)} in`;
}

export type PixelRow = { label: string; text: string; px300: string; px150: string };
export type Pick = { placement: Placement; size: SizeKey; sizeLabel: string; ok: boolean; reason?: string; basis?: string; rows: PixelRow[];
  widthLine?: string; heightLine?: string; typicalLine?: string; target?: string; from: string; cites: number[]; note?: string; noteSize?: string };

function pxPair(w: number, h: number | undefined) {
  const f = (d: number) => (h === undefined ? `${fmtPx(pxFor(w, d))} px wide` : `${fmtPx(pxFor(w, d))} × ${fmtPx(pxFor(h, d))} px`);
  return { px300: f(PRINT_DPI), px150: f(MIN_DPI) };
}
/** Everything the picker shows for one placement + garment size. */
export function pick(id: string, size: SizeKey): Pick | null {
  const p = placementById(id); if (!p) return null;
  const base = { placement: p, size, sizeLabel: SIZE_LABELS[size], from: p.from[size], cites: p.cites, note: p.note };
  const sz = sizeFor(p, size);
  if (!sz.ok) return { ...base, ok: false, reason: sz.reason, rows: [] };
  const rows: PixelRow[] = [];
  const sameEnds = sz.w.lo === sz.w.hi && sz.h.lo === sz.h.hi;
  if (!sameEnds) rows.push({ label: 'Small end of the range', text: `${fmt(sz.w.lo)} × ${fmt(sz.h.lo)} in`, ...pxPair(sz.w.lo, sz.h.lo) });
  if (sz.w.typ !== undefined) {
    const t = sz.h.typ;
    rows.push({ label: sameEnds ? 'Published size' : t === undefined ? 'Typical width' : 'Typical size', text: t === undefined ? `${fmt(sz.w.typ)} in wide` : `${fmt(sz.w.typ)} × ${fmt(t)} in`, ...pxPair(sz.w.typ, t) });
  }
  if (!sameEnds) rows.push({ label: 'Large end of the range', text: `${fmt(sz.w.hi)} × ${fmt(sz.h.hi)} in`, ...pxPair(sz.w.hi, sz.h.hi) });
  const basis = size === 'adult' ? 'Published sizes for adult S–XL T-shirts.'
    : size === 'youth' ? (sz.published ? 'Adult standard reduced 15–20% (ScreenPrinting.com’s youth rule), widened to include Stahls’ published youth sizes.' : 'Adult standard reduced 15–20% (ScreenPrinting.com’s youth rule). Derived, not a published size chart.')
    : sz.derived ? 'Adult standard scaled up by as much as 15% “if needed for outlier sizes” (ScreenPrinting.com). Derived, not a published size chart.' : '';
  const noteSize = size === 'youth' && p.sameYouth && !p.youthPublished ? p.noteYouth : size === 'xl' && p.sameXl ? p.noteXl : undefined;
  return { ...base, ok: true, basis, rows, noteSize,
    widthLine: `${spanText(sz.w)} wide`, heightLine: `${spanText(sz.h)} tall`,
    typicalLine: sz.w.typ !== undefined ? `Typical width ${fmt(sz.w.typ)} in${sz.h.typ !== undefined ? `, typical height ${fmt(sz.h.typ)} in` : ''}` : undefined,
    target: `Make the file at least ${fmtPx(pxFor(sz.w.hi, PRINT_DPI))} px wide and ${fmtPx(pxFor(sz.h.hi, PRINT_DPI))} px tall to cover the whole range at 300 DPI.` };
}

export const citeHtml = (ns: number[]) => `<sup class="cite">${ns.map((n) => `<a href="#source-${n}" aria-label="Source ${n}">${n}</a>`).join(', ')}</sup>`;
/** HTML for the picker result (strings from this file only; no user text is inserted). */
export function resultHtml(r: Pick): string {
  const head = `<strong class="ps-title">${r.placement.name}, ${r.sizeLabel}</strong>`;
  const from = `<span class="ps-from"><b>From the collar:</b> ${r.from}</span>`;
  if (!r.ok) return `${head}<span class="ps-none">${r.reason}</span>${from}`;
  const rows = r.rows.map((x) => `<tr><th scope="row">${x.label}<span>${x.text}</span></th><td>${x.px300}</td><td>${x.px150}</td></tr>`).join('');
  return `${head}<span class="ps-size">${r.widthLine} × ${r.heightLine}</span>`
    + (r.typicalLine ? `<span class="ps-typ">${r.typicalLine}</span>` : '')
    + `<span class="ps-basis">${r.basis}${r.noteSize ? ' ' + r.noteSize : ''} ${citeHtml(r.cites)}</span>`
    + `<span class="ps-tablewrap"><table class="ps-px"><thead><tr><th scope="col">Print size</th><th scope="col">At 300 DPI (sharp)</th><th scope="col">At 150 DPI (minimum)</th></tr></thead><tbody>${rows}</tbody></table></span>`
    + `<span class="ps-target">${r.target}</span>`
    + from;
}
