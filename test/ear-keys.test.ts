import { test } from 'node:test';
import assert from 'node:assert/strict';
import { question, type Quiz } from '../src/engines/ear.ts';
import { capoOptions, voiceKeys } from '../src/engines/keys.ts';

const seq = (...xs: number[]) => { let i = 0; return () => xs[i++ % xs.length]; };

test('every quiz answer is one of its choices, and the notes match it', () => {
  for (const quiz of ['quality', 'interval', 'function'] as Quiz[]) {
    for (let k = 0; k < 200; k++) {
      const q = question(quiz);
      assert.ok(q.choices.includes(q.answer), `${quiz}: ${q.answer}`);
      assert.ok(q.play.flat().every((n) => n >= 40 && n <= 80), `${quiz} range`);
    }
  }
  const minor = question('quality', seq(0, 0.9)); // root G3, pick Minor
  assert.equal(minor.answer, 'Minor');
  assert.deepEqual(minor.play[0], [55, 58, 62]);
  const fifth = question('interval', seq(0, 0.6)); // index 4 of 7
  assert.equal(fifth.answer, 'Perfect 5th');
  assert.equal(fifth.play[1][0] - fifth.play[0][0], 7);
  const vi = question('function', seq(0, 0.99));
  assert.equal(vi.answer, 'vi');
  assert.deepEqual(vi.play[2].map((n) => n - vi.play[0][0]), [9, 12, 16]);
});

test('voice keys fit the typical melody range', () => {
  const keys = voiceKeys(48, 67); // C3 to G4: room for exactly 3 tonics (53, 54, 55)
  assert.deepEqual(keys.map((k) => k.tonic).sort(), [53, 54, 55]);
  assert.equal(keys[0].tonic, 54); // the middle one has the most room
  for (const k of voiceKeys(40, 76)) assert.ok(k.tonic - 5 >= 40 && k.tonic + 12 <= 76);
  assert.equal(voiceKeys(40, 76).length, 12);
  assert.deepEqual(voiceKeys(60, 70), []);
});

test('capo options give open shapes', () => {
  assert.deepEqual(capoOptions(0, false).map((o) => o.capo), [0, 3, 5]); // C: open C, then A and G shapes
  assert.deepEqual(capoOptions(3, false), [{ capo: 1, shape: 2 }, { capo: 3, shape: 0 }, { capo: 6, shape: 9 }]); // Eb: D, C, A shapes
  assert.deepEqual(capoOptions(11, true), [{ capo: 2, shape: 9 }, { capo: 7, shape: 4 }]); // Bm: Am, Em shapes
});
