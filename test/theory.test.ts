import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chordFor, scaleNotes } from '../src/engines/chords.ts';
import { CADENCES, INTERVALS, MODES, PROGRESSIONS, steps } from '../src/app/chords/theory.ts';

test('scale notes follow the key signature', () => {
  assert.equal(scaleNotes(0, 'major').map((n) => n.name).join(' '), 'C D E F G A B');
  assert.equal(scaleNotes(5, 'major').map((n) => n.name).join(' '), 'F G A Bb C D E');
  assert.equal(scaleNotes(9, 'minor').map((n) => n.name).join(' '), 'A B C D E F G');
  assert.equal(scaleNotes(4, 'minor').map((n) => n.name).join(' '), 'E F# G A B C D');
});

test('step patterns', () => {
  assert.equal(steps(MODES[0].semis).join(' '), 'W W H W W W H');
  assert.equal(steps(MODES[5].semis).join(' '), 'W H W W H W W');
  for (const m of MODES) assert.equal(m.semis.length, 7, m.name);
});

test('every example plays in every key, intervals cover 1-12', () => {
  for (const e of [...CADENCES, ...PROGRESSIONS]) for (let r = 0; r < 12; r++) e.numerals.forEach((n) => chordFor(n, r, e.mode));
  assert.deepEqual(INTERVALS.map((i) => i.semis), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
});
