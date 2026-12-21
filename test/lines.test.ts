import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LINES, lineNotes, tab } from '../src/engines/lines.ts';
import { slotTimes } from '../src/engines/strum.ts';

const by = (id: string) => LINES.find((l) => l.id === id)!;

test('every pattern parses, divides into beats and plays in all keys', () => {
  assert.equal(new Set(LINES.map((l) => l.id)).size, LINES.length);
  for (const l of LINES) {
    const n = l.notation.split(/\s+/).length;
    assert.equal(n % 4, 0, l.id);
    assert.equal(slotTimes(l, 100).length, n);
    for (let pc = 0; pc < 12; pc++) {
      const notes = lineNotes(l, pc, pc % 2 === 0, (pc + 5) % 12);
      assert.ok(notes.flat().every((m) => Number.isFinite(m)), `${l.id} in ${pc}`);
      const t = tab(notes, l.instrument);
      assert.ok(t.flat().every(([s, f]) => f >= 0 && f <= 20 && s >= 0), `${l.id} tab in ${pc}`);
    }
  }
});

test('degrees follow the chord', () => {
  // A (pc 9) on bass: root A1 = 33. Major third C#2 = 37, minor third C2 = 36.
  assert.deepEqual(lineNotes(by('bass-walk'), 9, false, 2).slice(0, 3), [[33], [37], [40]]);
  assert.equal(lineNotes(by('bass-walk'), 9, true, 2)[1][0], 36);
  // Approach to D (pc 2): a half step below D2 (38) = 37.
  assert.equal(lineNotes(by('bass-walk'), 9, false, 2)[3][0], 37);
  // Power chord on E guitar: E2 + B2.
  assert.deepEqual(lineNotes(by('gtr-power'), 4, false, 4)[0], [40, 47]);
});

test('tab: E power chord is open E + A string 2nd fret; A on bass is the 5th fret of the E string', () => {
  assert.deepEqual(tab([[40, 47]], 'guitar')[0], [[0, 0], [1, 2]]);
  assert.deepEqual(tab(lineNotes(by('bass-roots'), 9, false, 9), 'bass')[0], [[0, 5]]);
  // High root (C on guitar is fret 8 on the low E): the box moves to the A string, fret 3.
  assert.deepEqual(tab([[48]], 'guitar')[0], [[1, 3]]);
});
