import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PATTERNS, barSeconds, slotTimes, slots } from '../src/engines/strum.ts';

test('every pattern divides evenly into its beats and uses only known strokes', () => {
  for (const p of PATTERNS) {
    const s = slots(p);
    const beats = { '4/4': 4, '3/4': 3, '6/8': 2 }[p.meter];
    assert.equal(s.length % beats, 0, p.id);
    assert.ok(s.every((x) => 'DUXB-'.includes(x.stroke)), p.id);
    assert.ok(s.some((x) => x.stroke !== '-'), p.id);
    assert.equal(new Set(PATTERNS.map((q) => q.id)).size, PATTERNS.length);
  }
});

test('counts read the way players say them', () => {
  const by = (id: string) => slots(PATTERNS.find((p) => p.id === id)!).map((s) => s.count).join(' ');
  assert.equal(by('eighths'), '1 & 2 & 3 & 4 &');
  assert.equal(by('funk'), '1 e & a 2 e & a 3 e & a 4 e & a');
  assert.equal(by('waltz'), '1 & 2 & 3 &');
  assert.equal(by('six-eight'), '1 2 3 4 5 6');
  const folk = slots(PATTERNS.find((p) => p.id === 'folk')!);
  assert.deepEqual(folk.map((s) => s.stroke).join(''), 'D-DU-UDU');
  assert.ok(slots(PATTERNS.find((p) => p.id === 'rock')!)[1].accent);
});

test('slot times: straight, swung, and bar length', () => {
  const eighths = PATTERNS.find((p) => p.id === 'eighths')!;
  assert.deepEqual(slotTimes(eighths, 120).slice(0, 3), [0, 0.25, 0.5]);
  assert.equal(barSeconds(eighths, 120), 2);
  const shuffle = PATTERNS.find((p) => p.id === 'shuffle')!;
  const t = slotTimes(shuffle, 60);
  assert.ok(Math.abs(t[1] - 2 / 3) < 1e-9 && t[2] === 1, 'swung "&" lands at 2/3 of the beat');
  const six = PATTERNS.find((p) => p.id === 'six-eight')!;
  assert.equal(barSeconds(six, 60), 2); // two big beats
  assert.ok(Math.abs(slotTimes(six, 60)[3] - 1) < 1e-9); // slot 4 starts the second big beat
});
