import { test } from 'node:test';
import assert from 'node:assert/strict';
import { melodyNotes, melodySteps } from '../src/engines/melody.ts';
import { TUNE_GROUPS } from '../src/app/chords/melody.ts';

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const MINOR = [0, 2, 3, 5, 7, 8, 10];

test('degrees, holds, rests and octaves', () => {
  const n = melodyNotes('1 - 3 . | 8 0', MAJOR);
  assert.deepEqual(n.map((x) => [x.semis, x.start, x.steps]), [[0, 0, 2], [4, 2, 1], [null, 3, 1], [12, 4, 1], [-1, 5, 1]]);
  assert.equal(melodySteps('1 - 3 . | 8 0'), 6);
  assert.equal(melodyNotes('3', MINOR)[0].semis, 3);
  assert.throws(() => melodyNotes('1 x', MAJOR));
});

test('every tune parses, fills whole bars and has a chord per bar', () => {
  for (const g of TUNE_GROUPS) for (const t of g.tunes) {
    for (const line of [t.notes, t.minor ?? t.notes]) {
      const steps = melodySteps(line);
      assert.equal(steps % 8, 0, `${t.id} is ${steps} steps`);
      assert.ok(melodyNotes(line, MAJOR).length > 0);
      if (t.chords) assert.equal(t.chords.length, steps / 8, `${t.id} chords`);
    }
    if (t.minor) assert.equal(melodySteps(t.minor), melodySteps(t.notes), `${t.id} minor length`);
  }
});
