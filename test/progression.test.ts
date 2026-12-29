import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addBridge, addTension, chordFor, dominantOf, endHome, keyMix, repeatWithTurn, roleOf, type Mode } from '../src/engines/chords.ts';
import { GENRES } from '../src/app/chords/genres.ts';
import { KEY_MIXES, NEXT, TECHNIQUES } from '../src/app/chords/progressions.ts';

const inC = (p: string[]) => p.map((n) => chordFor(n, 0, 'major').symbol).join(' ');
const inAm = (p: string[]) => p.map((n) => chordFor(n, 9, 'minor').symbol).join(' ');
const MODES: Mode[] = ['major', 'minor'];

test('what a chord does: home, away or tension', () => {
  assert.deepEqual(['I', 'Imaj9', 'IV', 'V', 'V7', 'vii°', 'III7', 'I7', 'bVII'].map((n) => roleOf(n, 'major')),
    ['home', 'home', 'away', 'tension', 'tension', 'tension', 'tension', 'home', 'away']);
  assert.deepEqual(['i', 'III', 'III7', 'iv', 'ii°', 'V7', '#vii°7'].map((n) => roleOf(n, 'minor')),
    ['home', 'home', 'tension', 'away', 'away', 'tension', 'tension']);
});

test('the V7 of a chord', () => {
  assert.equal(inC(['vi', 'ii', 'I'].map((n) => dominantOf(n, 'major')!)), 'E7 A7 G7');
  assert.equal(dominantOf('vii°', 'major'), null);
});

test('stretching a progression', () => {
  const p = ['I', 'V', 'vi', 'IV'];
  assert.equal(inC(repeatWithTurn(p, 'major')), 'C G Am F C G Am G7');
  assert.equal(inC(repeatWithTurn(['I', 'IV', 'V'], 'major')), 'C F F C F G7');
  assert.equal(inC(addTension(['I', 'vi', 'IV'], 'major')!), 'C E7 Am F');
  assert.equal(inC(endHome(p, 'major')), 'C G Am F G7 C');
  assert.equal(inC(endHome(['I', 'V'], 'major')), 'C G C');
  assert.equal(inAm(endHome(['i'], 'minor')), 'Am Dm E7 Am');
  assert.equal(inC(addBridge(['vi', 'IV'], 'major')), 'Am F F C Dm G7');
  let q: string[] | null = p;
  for (let i = 0; q && i < 20; i++) q = addTension(q, 'major');
  assert.equal(q, null); // it runs out instead of piling up
});

test('visiting another key', () => {
  assert.equal(inC(keyMix(7, 'major', 'major').path), 'C Am D7 G Em Dm G7 C');
  assert.equal(inC(keyMix(9, 'minor', 'major').path), 'C Dm E7 Am F Dm G7 C');
  assert.equal(inC(keyMix(7, 'major', 'major').shared), 'G Am C Em');
  assert.deepEqual(keyMix(1, 'major', 'major').shared, []);
  assert.equal(inAm(keyMix(3, 'major', 'minor').path), 'Am Dm G7 C Am Dm E7 Am');
});

test('every suggestion and example plays in every key', () => {
  for (const mode of MODES) for (let root = 0; root < 12; root++) {
    for (const [role, list] of Object.entries(NEXT[mode])) for (const n of list) {
      chordFor(n.numeral, root, mode);
      assert.equal(roleOf(n.numeral, mode), role, `${mode} ${n.numeral}`);
    }
    for (const k of KEY_MIXES[mode]) for (const n of [...k.dip, ...keyMix(k.semis, k.mode, mode).path]) chordFor(n, root, mode);
  }
  for (const g of [...TECHNIQUES, ...GENRES]) for (const p of g.presets) for (let root = 0; root < 12; root++) p.numerals.forEach((n) => chordFor(n, root, p.mode));
});
