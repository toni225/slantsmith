// Ear-training questions. Each question is what to play (steps of MIDI notes, sounded together) and
// the right answer among a few choices. `rng` returns [0, 1) so tests can fix the sequence.

export type Quiz = 'quality' | 'interval' | 'function';
export interface Question { play: number[][]; answer: string; choices: string[] }

const pick = <T>(xs: readonly T[], rng: () => number) => xs[Math.floor(rng() * xs.length)];

export const QUALITY_CHOICES = ['Major', 'Minor'];
export const INTERVAL_CHOICES: [number, string][] = [[2, 'Major 2nd'], [3, 'Minor 3rd'], [4, 'Major 3rd'], [5, 'Perfect 4th'], [7, 'Perfect 5th'], [9, 'Major 6th'], [12, 'Octave']];
// Home chord first, so the ear knows the key, then one of the four chords most songs live on.
export const FUNCTION_CHOICES: [string, number, boolean][] = [['I', 0, false], ['IV', 5, false], ['V', 7, false], ['vi', 9, true]];

const triad = (root: number, minor: boolean) => [root, root + (minor ? 3 : 4), root + 7];

export function question(quiz: Quiz, rng: () => number = Math.random): Question {
  const root = 55 + Math.floor(rng() * 12); // G3 to F#4: comfortable for a small speaker
  if (quiz === 'quality') {
    const answer = pick(QUALITY_CHOICES, rng);
    const c = triad(root, answer === 'Minor');
    return { play: [c, ...c.map((n) => [n]), c], answer, choices: QUALITY_CHOICES };
  }
  if (quiz === 'interval') {
    const [semis, answer] = pick(INTERVAL_CHOICES, rng);
    return { play: [[root], [root + semis], [root, root + semis]], answer, choices: INTERVAL_CHOICES.map((c) => c[1]) };
  }
  const [answer, step, minor] = pick(FUNCTION_CHOICES, rng);
  const lo = root - 7; // keep the chords below the melody range
  return { play: [triad(lo, false), [], triad(lo + step, minor)], answer, choices: FUNCTION_CHOICES.map((c) => c[0]) };
}
