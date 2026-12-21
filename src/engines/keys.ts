// Picking a key: which keys suit a voice, and where to put a capo to play a key with open shapes.

// A typical melody runs from the 5th below home (5 half steps down) to home an octave up.
export const MELODY_LOW = -5;
export const MELODY_HIGH = 12;

// Keys whose typical melody fits between `low` and `high` (MIDI notes). Each key once, at the lowest
// tonic that fits; `room` is the spare half steps, so the middle choices come out on top.
export function voiceKeys(low: number, high: number): { pc: number; tonic: number; room: number }[] {
  const out = new Map<number, { pc: number; tonic: number; room: number }>();
  for (let t = low - MELODY_LOW; t + MELODY_HIGH <= high; t++) {
    const pc = t % 12;
    if (!out.has(pc)) out.set(pc, { pc, tonic: t, room: Math.min(t + MELODY_LOW - low, high - t - MELODY_HIGH) });
  }
  return [...out.values()].sort((a, b) => b.room - a.room || a.tonic - b.tonic);
}

// Open-position keys that sound full on guitar.
const OPEN: Record<'major' | 'minor', number[]> = { major: [0, 2, 4, 7, 9], minor: [9, 4, 2] }; // C D E G A / Am Em Dm

// Capo positions (0-7) that let you play the key `pc` with open shapes: capo + shape key = key heard.
export function capoOptions(pc: number, minor: boolean): { capo: number; shape: number }[] {
  const out: { capo: number; shape: number }[] = [];
  for (let capo = 0; capo <= 7; capo++) {
    const shape = (((pc - capo) % 12) + 12) % 12;
    if (OPEN[minor ? 'minor' : 'major'].includes(shape)) out.push({ capo, shape });
  }
  return out;
}
