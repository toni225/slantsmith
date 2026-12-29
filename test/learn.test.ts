import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BASS_TUNING, QUALITIES, TUNING, voicings } from '../src/engines/guitar.ts';
import { fit, notePc, parseChord, parseNotes, place, pluck } from '../src/engines/learn.ts';
import { LEARN_LESSONS, LEVELS, type Sound } from '../src/app/chords/learn.ts';

test('notes and chords parse', () => {
  assert.deepEqual(parseNotes('C4 - E2+Bb3').map((s) => s.map((n) => n.midi)), [[60], [], [40, 58]]);
  assert.equal(notePc('Cb'), 11);
  assert.deepEqual(parseChord('F#m7'), { root: 'F#', pc: 6, quality: 'm7' });
  assert.throws(() => parseNotes('H3'));
});

test('notes land on separate strings, or not at all', () => {
  assert.deepEqual(place([48, 52, 55, 60], TUNING), [{ s: 1, f: 3 }, { s: 2, f: 2 }, { s: 3, f: 0 }, { s: 4, f: 1 }]); // the open C shape
  assert.equal(place([40, 41], TUNING), undefined);
});

test('a plucked string sounds in tune, low and high', () => {
  let seed = 1;
  const rng = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const midi of [28, 40, 57, 69]) {
    const rate = 44100, x = pluck(midi, rate, rng), want = rate / (440 * 2 ** ((midi - 69) / 12));
    const corr = (lag: number) => { let c = 0; for (let i = 8000; i < 24000; i++) c += x[i] * x[i + lag]; return c; };
    // The strongest repeat near ten periods in, to a tenth of a sample a period.
    let best = 0, at = 0;
    for (let lag = Math.floor(want * 9.6); lag < want * 10.4; lag++) if (corr(lag) > best) { best = corr(lag); at = lag; }
    assert.ok(Math.abs(1200 * Math.log2(at / 10 / want)) < 5, `midi ${midi} is ${1200 * Math.log2(at / 10 / want)} cents out`);
  }
});

test('every lesson plays on every instrument, and every task has an answer', () => {
  const ids = new Set(LEARN_LESSONS.map((l) => l.id));
  assert.equal(ids.size, LEARN_LESSONS.length);
  const order = LEARN_LESSONS.map((l) => LEVELS.findIndex((v) => v.name === l.level));
  assert.deepEqual(order, [...order].sort((a, b) => a - b), 'levels in order');
  for (const l of LEARN_LESSONS) {
    assert.ok(l.examples.length && l.tasks.length >= 2 && l.guitar && l.piano && l.bass, l.id);
    for (const s of [...l.examples, ...l.tasks.filter((t) => t.notes || t.chords)] as Sound[]) {
      assert.ok(!s.notes !== !s.chords, `${l.id}: notes or chords, not both`);
      if (s.chords) for (const c of s.chords.split(' ')) {
        const { pc, quality } = parseChord(c);
        assert.ok(QUALITIES.some((q) => q.id === quality), `${l.id}: ${c}`);
        assert.ok(voicings(pc, quality).length, `${l.id}: no shape for ${c}`);
      }
      if (!s.notes) continue;
      const steps = parseNotes(s.notes).filter((x) => x.length).map((x) => x.map((n) => n.midi));
      for (const [name, tuning] of [['guitar', TUNING], ['bass', BASS_TUNING]] as const) {
        const play = name === 'bass' ? steps.map((x) => [x[0]]) : steps; // a bass takes the lowest note
        const d = fit(play.flat(), tuning[0], tuning[tuning.length - 1] + 5);
        assert.ok(d !== undefined && play.every((x) => place(x.map((n) => n + d), [...tuning])), `${l.id} on ${name}: ${s.notes}`);
      }
      assert.ok(fit(steps.flat(), 48, 72) !== undefined, `${l.id} on piano: ${s.notes}`);
    }
    for (const t of l.tasks) {
      assert.ok(!t.options !== !t.tap, `${l.id}: ${t.ask}`);
      if (t.options) assert.equal(new Set(t.options).size, t.options.length, t.ask);
      if (t.tap) t.tap.split(' ').forEach(notePc);
    }
  }
});
