// Notes, fretboard placing and the plucked-string sound for the Learn page. Pure functions, no UI.

const PC: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

/** "F#" -> 6, "Bb" -> 10. */
export function notePc(name: string): number {
  const m = /^([A-G])([#b]?)$/.exec(name);
  if (!m) throw new Error(`bad note: ${name}`);
  return (PC[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? 11 : 0)) % 12;
}

export interface Note { name: string; midi: number }
/** "C3 E3+G3 -" -> steps of notes sounded together; "-" is a rest. C4 is middle C (60). */
export function parseNotes(text: string): Note[][] {
  return text.split(' ').map((step) => step === '-' ? [] : step.split('+').map((t) => {
    const m = /^([A-G][#b]?)(\d)$/.exec(t);
    if (!m) throw new Error(`bad note: ${t}`);
    return { name: m[1], midi: notePc(m[1]) + 12 * (Number(m[2]) + 1) };
  }));
}

/** "F#m7" -> root F#, quality "m7" (a QUALITIES id in guitar.ts). */
export function parseChord(symbol: string): { root: string; pc: number; quality: string } {
  const m = /^([A-G][#b]?)(.*)$/.exec(symbol);
  if (!m) throw new Error(`bad chord: ${symbol}`);
  return { root: m[1], pc: notePc(m[1]), quality: m[2] };
}

/** The first octave shift that puts every note in range, or undefined. */
export function fit(notes: number[], low: number, high: number): number | undefined {
  return [0, 12, -12, -24].find((d) => notes.every((n) => n + d >= low && n + d <= high));
}

export interface Fret { s: number; f: number } // s: string, 0 = lowest
/** Notes (low to high) on the strings within frets 0-5, one a string, lowest fret first; undefined if they don't fit. */
export function place(notes: number[], tuning: number[]): Fret[] | undefined {
  const out: Fret[] = [];
  let from = 0;
  for (const n of notes) {
    let best: Fret | undefined;
    for (let s = from; s < tuning.length; s++) {
      const f = n - tuning[s];
      if (f >= 0 && f <= 5 && (!best || f < best.f)) best = { s, f };
    }
    if (!best) return undefined;
    out.push(best);
    from = best.s + 1;
  }
  return out;
}

/** A plucked string (Karplus-Strong): a burst of noise goes round a delay line and dulls each time. */
export function pluck(midi: number, rate: number, rng: () => number = Math.random): Float32Array<ArrayBuffer> {
  const delay = rate / (440 * 2 ** ((midi - 69) / 12)) - 0.5; // averaging two samples below adds the other half
  const period = Math.floor(delay);
  const frac = delay - period; // the part between two samples: without it high notes go out of tune
  const out = new Float32Array(Math.floor(rate * 2.2));
  let prev = 0;
  for (let i = 0; i < period + 2; i++) out[i] = prev = 0.5 * prev + 0.5 * (rng() * 2 - 1); // softened noise: a thumb, not a pick
  for (let i = period + 2; i < out.length; i++) {
    const a = out[i - period], b = out[i - period - 1], c = out[i - period - 2];
    out[i] = 0.499 * ((1 - frac) * (a + b) + frac * (b + c));
  }
  let peak = 0;
  for (const v of out) peak = Math.max(peak, Math.abs(v));
  const fade = rate * 0.2;
  for (let i = 0; i < out.length; i++) out[i] *= Math.min(1, (out.length - i) / fade) / peak;
  return out;
}
