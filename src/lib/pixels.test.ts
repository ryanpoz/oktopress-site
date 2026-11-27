import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pxToInches, inchesToPx, parseNum, pixelsFor, inchesFor } from './pixels.ts';

test('parses typed numbers', () => {
  assert.equal(parseNum('3,000'), 3000); assert.equal(parseNum(' 3000 px'), 3000); assert.equal(parseNum('12.5'), 12.5);
  assert.ok(Number.isNaN(parseNum(''))); assert.ok(Number.isNaN(parseNum('abc'))); assert.ok(Number.isNaN(parseNum('-5')));
});
test('pixels to inches matches the page tables', () => {
  for (const [px, at300, at150] of [[600, 2, 4], [900, 3, 6], [1050, 3.5, 7], [1200, 4, 8], [1500, 5, 10], [1800, 6, 12], [2400, 8, 16], [3000, 10, 20], [3600, 12, 24], [4200, 14, 28], [4500, 15, 30]]) {
    assert.equal(inchesFor(px, 300), at300); assert.equal(inchesFor(px, 150), at150);
  }
  const r = pxToInches('3000', '300'); assert.ok(r.ok);
  if (r.ok) { assert.equal(r.line, '3,000 px at 300 PPI = 10 in (25.4 cm)'); assert.equal(r.sharp, 'Sharp print size (300 PPI): 10 in'); assert.equal(r.minimum, 'Bare minimum (150 PPI): 20 in'); }
});
test('screen PPI answers from the page', () => {
  const a = pxToInches('3000', '72'); assert.ok(a.ok && a.line.startsWith('3,000 px at 72 PPI = 41.67 in'));
  const b = pxToInches('3000', '96'); assert.ok(b.ok && b.line.startsWith('3,000 px at 96 PPI = 31.25 in'));
  const c = pxToInches('1000', '300'); assert.ok(c.ok && c.line.startsWith('1,000 px at 300 PPI = 3.33 in'));
});
test('inches to pixels', () => {
  const r = inchesToPx('12'); assert.ok(r.ok && r.line === '12 in needs 3,600 px at 300 PPI, or 1,800 px at 150 PPI');
  assert.equal(pixelsFor(3.5, 300), 1050); assert.equal(pixelsFor(0.1, 300), 30);
});
test('rejects bad input', () => {
  assert.equal(pxToInches('', '300').ok, false); assert.equal(pxToInches('100', '0').ok, false); assert.equal(inchesToPx('x').ok, false);
});
