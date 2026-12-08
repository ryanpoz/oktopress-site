import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PLACEMENTS, SIZE_KEYS, placementById, sizeFor, sizeCell, pick, resultHtml, pxFor } from './print-sizes.ts';

const cell = (id: string, size: 'youth' | 'adult' | 'xl') => sizeCell(sizeFor(placementById(id)!, size));

test('adult sizes are the published ranges', () => {
  assert.equal(cell('left-chest', 'adult'), '2.5–5 × 2–5 in');
  assert.equal(cell('pocket', 'adult'), '3.5 × 3.5 in');
  assert.equal(cell('center-chest', 'adult'), '5–10 × 4–8 in');
  assert.equal(cell('full-front', 'adult'), '11–12 × 10–14 in');
  assert.equal(cell('oversized-front', 'adult'), '12–15 × 11–16 in');
  assert.equal(cell('back-collar', 'adult'), '1–3 × 1–3 in');
  assert.equal(cell('upper-back', 'adult'), '10–14 × 1–6 in');
  assert.equal(cell('full-back', 'adult'), '10–14 × 6–16 in');
  assert.equal(cell('sleeve', 'adult'), '1–4 × 1–4 in');
  assert.equal(cell('neck-label', 'adult'), '2–3.5 × 2–3 in');
});
test('typical sizes only where a source names a standard', () => {
  assert.equal(placementById('left-chest')!.adult.w.typ, 3.5);
  assert.equal(placementById('full-front')!.adult.h.typ, 11);
  assert.equal(placementById('full-back')!.adult.h.typ, 14);
  assert.equal(placementById('oversized-front')!.adult.w.typ, undefined);
  assert.equal(placementById('center-chest')!.adult.h.typ, undefined);
});
test('youth: Stahls published youth sizes are inside the youth range; the rule gives the rest', () => {
  assert.equal(cell('full-front', 'youth'), '8.5–10.5 × 8.5–10.5 in');
  assert.equal(cell('left-chest', 'youth').split(' × ')[0], '2.8–3.5');
  assert.equal(cell('pocket', 'youth'), '3.5 × 3.5 in');
  assert.equal(cell('full-back', 'youth'), '9.6–10.2 × 11.2–11.9 in'); // 12 x 0.80-0.85, 14 x 0.80-0.85
  assert.equal(sizeFor(placementById('oversized-front')!, 'youth').ok, false);
  for (const id of ['back-collar', 'neck-label']) assert.equal(cell(id, 'youth'), cell(id, 'adult'), id);
});
test('2XL+ scales the adult standard up by at most 15%', () => {
  assert.equal(cell('full-front', 'xl'), '11–12.6 × 11–12.6 in');
  assert.equal(cell('left-chest', 'xl').split(' × ')[0], '3.5–4');
  assert.equal(cell('full-back', 'xl'), '12–13.8 × 14–16.1 in');
  assert.equal(cell('pocket', 'xl'), '3.5 × 3.5 in');
  assert.equal(sizeFor(placementById('oversized-front')!, 'xl').ok, false);
});
test('pixel maths: inches x DPI, rounded up', () => {
  assert.equal(pxFor(3.5, 300), 1050); assert.equal(pxFor(3.5, 150), 525);
  assert.equal(pxFor(12, 300), 3600); assert.equal(pxFor(14, 300), 4200); assert.equal(pxFor(12.6, 300), 3780);
  const p = pick('full-front', 'adult')!;
  assert.deepEqual(p.rows.map((r) => r.label), ['Small end of the range', 'Typical size', 'Large end of the range']);
  assert.equal(p.rows[1].px300, '3,300 × 3,300 px'); assert.equal(p.rows[1].px150, '1,650 × 1,650 px');
  assert.equal(p.rows[2].px300, '3,600 × 4,200 px'); assert.equal(p.rows[2].px150, '1,800 × 2,100 px');
  const l = pick('left-chest', 'adult')!;
  assert.equal(l.rows[1].label, 'Typical width'); assert.equal(l.rows[1].px300, '1,050 px wide'); assert.equal(l.rows[1].px150, '525 px wide');
  const pk = pick('pocket', 'adult')!; assert.deepEqual(pk.rows.map((r) => r.label), ['Published size']); assert.equal(pk.rows[0].px300, '1,050 × 1,050 px');
});
test('every placement and size renders, with sources in range and a collar note', () => {
  for (const p of PLACEMENTS) {
    assert.ok(p.cites.length > 0 && p.cites.every((n) => n >= 1 && n <= 5), p.id);
    for (const s of SIZE_KEYS) {
      assert.ok(p.from[s].length > 10, `${p.id} ${s} position`);
      const r = pick(p.id, s)!; const h = resultHtml(r);
      assert.ok(h.includes(p.name)); assert.ok(h.includes('From the collar'));
      if (r.ok) assert.ok(r.rows.length > 0 && h.includes('At 300 DPI') && !h.includes('NaN') && !h.includes('undefined'), `${p.id} ${s}`);
      else assert.ok(r.reason && !h.includes('At 300 DPI'));
    }
  }
  assert.equal(pick('nope', 'adult'), null);
});
