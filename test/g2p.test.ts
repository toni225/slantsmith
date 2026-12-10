// The app's copy of our letter-to-sound model must say what PyTorch says (fixture from train_g2p.py --export).
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { G2p } from '../src/engines/g2p.ts';

const dir = new URL('../src/assets/model/en-us/', import.meta.url);
const bin = readFileSync(new URL('g2p.bin', dir));
const g2p = new G2p(JSON.parse(readFileSync(new URL('g2p.json', dir), 'utf8')), bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength));

test('g2p in TypeScript matches the PyTorch model', () => {
  for (const line of readFileSync(new URL('./g2p_fixture.txt', import.meta.url), 'utf8').trim().split('\n')) {
    const [word, ...phones] = line.trim().split(' ');
    assert.deepEqual(g2p.predict(word), phones, word);
  }
});

test('g2p is fast enough to run per word, and skips letters it does not know', () => {
  const start = performance.now();
  for (const w of ['skrrtinest', 'glowtowners', 'moonlightified']) g2p.predict(w);
  assert.ok((performance.now() - start) / 3 < 150, 'over 150 ms a word');
  assert.deepEqual(g2p.predict('123'), []);
});
