// Run: node --experimental-strip-types test/rhyme.test.ts
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadModel } from '../src/engines/model.ts';
import { RhymeEngine } from '../src/engines/rhyme.ts';
import { G2p } from '../src/engines/g2p.ts';

const dir = new URL('../src/assets/model/en-us/', import.meta.url);
const bin = (f: string) => new Uint8Array(readFileSync(new URL(f, dir)));
const manifest = JSON.parse(readFileSync(new URL('manifest.json', dir), 'utf8'));
const model = loadModel(readFileSync(new URL('lexicon.txt', dir), 'utf8'), bin('phones.bin'), bin('meta.bin'), bin('commonness.bin'), manifest.sounds);
const engine = new RhymeEngine(model, readFileSync(new URL('phrases.txt', dir), 'utf8').split('\n').filter(Boolean));
// Words the lexicon lacks get our model's guess, as in the app's worker.
const g2pBin = readFileSync(new URL('g2p.bin', dir));
const g2p = new G2p(JSON.parse(readFileSync(new URL('g2p.json', dir), 'utf8')), g2pBin.buffer.slice(g2pBin.byteOffset, g2pBin.byteOffset + g2pBin.byteLength));
engine.guess = (w) => g2p.predict(w);

const rows = readFileSync(new URL('./slantsmith_rhyme_test_set.csv', import.meta.url), 'utf8')
  .trim().split('\n').slice(1).map((l) => l.trim().split(','))
  .map(([input, expected, type, top]) => ({ input, expected, type, top: Number(top) }));

const SMALL = new Set(['as', 'the', 'to', 'your', 'it', 'of', 'and', 'so']);
function passes(r: (typeof rows)[number]): boolean {
  if (r.type === 'multi') {
    const ins = r.input.split(' ').filter((w) => !SMALL.has(w)), exp = r.expected.split(' ').filter((w) => !SMALL.has(w));
    return ins.every((w, i) => engine.rhymes(w).perfect.slice(0, r.top).some((x) => x.word === exp[i]));
  }
  const res = engine.rhymes(r.input);
  if (r.type === 'unknown') {
    // A guessed word passes when its top results rhyme with the expected word, i.e. the sound guess is right.
    const same = new Set([r.expected, ...engine.rhymes(r.expected).perfect.map((x) => x.word)]);
    return res.perfect.slice(0, r.top).some((x) => same.has(x.word));
  }
  const list = r.type === 'perfect' ? res.perfect : res.slant.filter((x) => x.type === r.type);
  return list.slice(0, r.top).some((x) => x.word === r.expected);
}

const group = (t: string) => (['assonance', 'consonance', 'family', 'additive', 'subtractive'].includes(t) ? 'slant' : t);
const tally: Record<string, { pass: number; total: number; misses: string[] }> = {};
for (const r of rows) {
  const g = (tally[group(r.type)] ??= { pass: 0, total: 0, misses: [] });
  g.total++;
  if (passes(r)) g.pass++; else g.misses.push(`${r.input}>${r.expected}`);
}

const NEED: Record<string, number> = { perfect: 0.95, slant: 0.8, multi: 0.7, unknown: 0.6 };
for (const [g, t] of Object.entries(tally)) {
  test(`${g}: ${t.pass}/${t.total} pass (need ${NEED[g] * 100}%)`, () => {
    assert.ok(t.pass / t.total >= NEED[g], `misses: ${t.misses.slice(0, 15).join(' ')}`);
  });
}

test('lookups are fast (p95 under 100 ms)', () => {
  const times = rows.map((r) => { const t = performance.now(); engine.rhymes(r.input.split(' ')[0]); return performance.now() - t; }).sort((a, b) => a - b);
  assert.ok(times[Math.floor(times.length * 0.95)] < 100);
});

test('explicit words can be hidden', () => {
  const all = engine.rhymes('duck').perfect.map((x) => x.word);
  const clean = engine.rhymes('duck', true).perfect.map((x) => x.word);
  // Both lists are capped at 50, so compare contents, not lengths.
  assert.ok(all.some((w) => !clean.includes(w)) && clean.every((w) => !model.explicit(model.ids.get(w)!)));
});

test('dictionary words CMU lacks are in the model, flagged estimated', () => {
  assert.ok(model.ids.has('aahed') && engine.rhymes('aahed').estimated);
  assert.ok(!engine.rhymes('walking').estimated);
  const id = (w: string) => model.ids.get(w)!;
  // Inflections are built on their base, so a plural rhymes like its singular plus "z".
  assert.deepEqual([...model.phones[id('cartographers')]].slice(0, -1), [...model.phones[id('cartographer')]]);
});

test('compounds also rhyme on their last part', () => {
  const words = (w: string) => engine.rhymes(w).perfect.map((x) => x.word);
  assert.ok(words('heartstrings').includes('things'));
  assert.ok(words('waterfall').includes('call'));
  assert.ok(words('daydreams').includes('seems'));
});

test('dropped-g words rhyme like the full word', () => {
  assert.deepEqual(engine.rhymes("runnin'").perfect.slice(0, 5), engine.rhymes('running').perfect.slice(0, 5));
});

test("word model: lyric forms are in, British spellings and silent-e words rhyme right", () => {
  const perfect = (w: string) => engine.rhymes(w).perfect.map((x) => x.word);
  assert.ok(model.words.includes("'til") && model.words.includes("'twas"));
  assert.ok(!model.words.includes("guys'") && !model.words.includes("runnin'"));
  assert.deepEqual(perfect('colour').slice(0, 5), perfect('color').slice(0, 5));
  assert.deepEqual(perfect('agonised').filter((w) => w !== 'agonized'), perfect('agonized').filter((w) => w !== 'agonised'));
  assert.ok(perfect('gamed').includes('named')); // game + d, not gam + ed
  assert.ok(perfect('rebilled').includes('filled')); // re + billed, built from known words, not guessed
  assert.ok(model.words.includes('firetruck') && model.words.includes('bassline')); // rarer words, buildable
  assert.ok(perfect('xylography').includes('photography')); // guessed word, rhyme taken from look-alike endings
  assert.ok(perfect('postatomic').includes('economic'));
});

test('hand-added words (tools/data/custom.dict) are in, count as real, and rhyme as written', () => {
  const id = (w: string) => model.words.indexOf(w);
  assert.ok(id('rizz') >= 0 && !model.isEstimated(id('rizz')));
  assert.ok(engine.rhymes('tryna').perfect.some((x) => x.word === 'china')); // was guessed "TREE-na"
  assert.ok(engine.rhymes('swag').perfect.some((x) => x.word === 'bag'));
});

test('phrase tab: phrases ending in a rhyme, most common first, never ending on the word itself', () => {
  const p = engine.rhymes('hold').phrases.map((x) => x.word);
  assert.ok(p.includes('all told') && p.includes('catch cold'), p.slice(0, 10).join(', '));
  assert.ok(!p.some((x) => x.endsWith(' hold')));
  assert.ok(engine.rhymes('heart').phrases.some((x) => x.word.endsWith(' art') || x.word.endsWith(' start')));
});

test('long rhyme parts get slant rhymes: same stressed vowel, beat count and last syllable', () => {
  const w = engine.rhymes('wonderful').slant.map((x) => x.word);
  assert.ok(w.includes('colorful'), w.slice(0, 10).join(', '));
  assert.ok(engine.rhymes('beautiful').slant.some((x) => x.word === 'musical'));
  assert.ok(!engine.rhymes('beautiful').slant.some((x) => x.word === 'dutiful')); // a perfect rhyme, not slant
  assert.equal(w[0], 'colorful'); // shares -ful, so it beats refundable (-undable)
  assert.ok(!engine.rhymes('memory').slant.slice(0, 10).some((x) => x.word === 'philadelphia')); // extra sounds rank lower
});

test('unknown words use the model guess, compounds rhyme on their last part', () => {
  assert.ok(engine.rhymes('yeeted').perfect.some((x) => x.word === 'treated'));
  assert.ok(engine.rhymes('glowtown').perfect.some((x) => x.word === 'down')); // GLOW-town: stress on the first part
  assert.ok(engine.rhymes('skrrtin').perfect.some((x) => x.word === 'certain'));
});
