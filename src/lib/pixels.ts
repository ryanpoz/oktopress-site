// Pixels <-> inches math for /pixels-to-inches. Pure functions, unit-tested in pixels.test.ts and used by the page script.
export const PRINT_PPI = 300;
export const MIN_PPI = 150;
export const CM_PER_INCH = 2.54;

export const round = (n: number, dp: number) => Math.round((n + Number.EPSILON) * 10 ** dp) / 10 ** dp;
/** Parse a user-typed number: accepts "3,000", " 3000 px", "12.5". Returns NaN when empty or invalid. */
export const parseNum = (s: string): number => {
  const t = String(s).replace(/[,\s]/g, '').replace(/(px|in|ppi|dpi|")$/i, '');
  return t === '' || !/^\d*\.?\d+$/.test(t) ? NaN : Number(t);
};
export const inchesFor = (px: number, ppi: number) => px / ppi;
export const pixelsFor = (inches: number, ppi: number) => Math.ceil(round(inches * ppi, 6));
export const cmFor = (inches: number) => inches * CM_PER_INCH;
export const fmtNum = (n: number, dp = 2) => round(n, dp).toLocaleString('en-US', { maximumFractionDigits: dp });

export type PxResult = { ok: true; line: string; sharp: string; minimum: string } | { ok: false; error: string };
export function pxToInches(pxRaw: string, ppiRaw: string): PxResult {
  const px = parseNum(pxRaw), ppi = parseNum(ppiRaw);
  if (!(px > 0)) return { ok: false, error: 'Type the image width in pixels.' };
  if (!(ppi > 0) || ppi > 4800) return { ok: false, error: 'Pick a PPI between 1 and 4,800.' };
  const inch = inchesFor(px, ppi);
  return { ok: true,
    line: `${fmtNum(px, 0)} px at ${fmtNum(ppi, 0)} PPI = ${fmtNum(inch)} in (${fmtNum(cmFor(inch), 1)} cm)`,
    sharp: `Sharp print size (300 PPI): ${fmtNum(inchesFor(px, PRINT_PPI))} in`,
    minimum: `Bare minimum (150 PPI): ${fmtNum(inchesFor(px, MIN_PPI))} in` };
}
export type InResult = { ok: true; line: string } | { ok: false; error: string };
export function inchesToPx(inRaw: string): InResult {
  const inch = parseNum(inRaw);
  if (!(inch > 0) || inch > 1000) return { ok: false, error: 'Type the print width in inches.' };
  return { ok: true, line: `${fmtNum(inch)} in needs ${fmtNum(pixelsFor(inch, PRINT_PPI), 0)} px at 300 PPI, or ${fmtNum(pixelsFor(inch, MIN_PPI), 0)} px at 150 PPI` };
}
