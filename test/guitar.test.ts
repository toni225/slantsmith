import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUALITIES, voicings, voicingNotes } from '../src/engines/guitar.ts';

test('every chord type has a shape in every key, and every shape plays the right notes', () => {
  for (const q of QUALITIES) for (let pc = 0; pc < 12; pc++) {
    const vs = voicings(pc, q.id);
    assert.ok(vs.length >= 1, `${pc}${q.id} has no shape`);
    const allowed = new Set(q.intervals);
    for (const v of vs) {
      const name = `${pc}${q.id} ${v.kind} ${v.frets.join(' ')}`;
      const iv = voicingNotes(v).map((m) => (m - pc + 120) % 12);
      assert.equal(iv[0], 0, `${name}: lowest note is the root`);
      assert.ok(iv.every((i) => allowed.has(i)), `${name}: only chord notes (${iv})`);
      // The notes that make the chord what it is: everything but the 5th (and the 9th of a 13th, which players drop).
      const must = q.id === '5' ? [7] : q.intervals.slice(1).filter((i) => i !== 7 && !(q.id === '13' && i === 2));
      for (const m of must) assert.ok(iv.includes(m), `${name}: missing ${m}`);
      assert.ok(v.frets.every((f) => f >= -1 && f <= 17), `${name}: fret range`);
      const fretted = v.frets.filter((f) => f > 0);
      assert.ok(fretted.length === 0 || Math.max(...fretted) - Math.min(...fretted) <= 4, `${name}: hand span`);
    }
  }
});

test('known shapes', () => {
  assert.deepEqual(voicings(0, '')[0].frets, [-1, 3, 2, 0, 1, 0]); // open C
  const f = voicings(5, '');
  assert.equal(f[0].kind, 'E shape');
  assert.deepEqual(f[0].frets, [1, 3, 3, 2, 1, 1]); // F barre
  assert.deepEqual(f[0].barre, { fret: 1, from: 0, to: 5 });
  assert.deepEqual(voicings(0, '9')[0].frets, [-1, 3, 2, 3, 3, 3]); // C9
  assert.equal(voicings(10, 'm')[0].base, 1); // Bbm: A shape at fret 1
});
