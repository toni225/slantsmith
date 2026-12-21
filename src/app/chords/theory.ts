// Music theory page content. Reference data, not product copy: intervals, chord jobs, cadences,
// progressions and modes, each with numerals or semitones the page can play in the chosen key.
import type { Mode } from '../../engines/chords';

export interface Interval { semis: number; name: string; short: string; feel: string }
export const INTERVALS: Interval[] = [
  { semis: 1, name: 'Minor 2nd', short: 'm2', feel: 'Tense, rubbing. The shark theme.' },
  { semis: 2, name: 'Major 2nd', short: 'M2', feel: 'A plain step. The first two notes of a major scale.' },
  { semis: 3, name: 'Minor 3rd', short: 'm3', feel: 'Sad or soft. The sound that makes a chord minor.' },
  { semis: 4, name: 'Major 3rd', short: 'M3', feel: 'Bright and settled. The sound that makes a chord major.' },
  { semis: 5, name: 'Perfect 4th', short: 'P4', feel: 'Open, a little unfinished. Start of many anthems.' },
  { semis: 6, name: 'Tritone', short: 'TT', feel: 'Unstable, wants to move. The pull inside a V7 chord.' },
  { semis: 7, name: 'Perfect 5th', short: 'P5', feel: 'Strong and hollow. A power chord is just this.' },
  { semis: 8, name: 'Minor 6th', short: 'm6', feel: 'Bittersweet, yearning.' },
  { semis: 9, name: 'Major 6th', short: 'M6', feel: 'Warm and sweet. The first leap of many old standards.' },
  { semis: 10, name: 'Minor 7th', short: 'm7', feel: 'Bluesy, relaxed tension. The 7 in a dominant 7th chord.' },
  { semis: 11, name: 'Major 7th', short: 'M7', feel: 'Dreamy, just short of home.' },
  { semis: 12, name: 'Octave', short: 'P8', feel: 'The same note, higher. Sounds like one note doubled.' },
];

// What each chord of the key tends to do: rest (home), move away, or pull back home.
export type Job = 'Home' | 'Away' | 'Pull';
export const JOBS: Record<Mode, Job[]> = {
  major: ['Home', 'Away', 'Home', 'Away', 'Pull', 'Home', 'Pull'],
  minor: ['Home', 'Away', 'Home', 'Away', 'Pull', 'Away', 'Pull'],
};
export const JOB_NOTE: Record<Job, string> = {
  Home: 'feels at rest (tonic family)',
  Away: 'moves away from home (subdominant family)',
  Pull: 'wants to go home (dominant family)',
};

export interface Example { name: string; numerals: string[]; mode: Mode; note: string }
export const CADENCES: Example[] = [
  { name: 'Full stop (authentic)', numerals: ['IV', 'V', 'I'], mode: 'major', note: 'V to I. The strongest ending there is; most choruses land on it.' },
  { name: 'Amen (plagal)', numerals: ['I', 'IV', 'I'], mode: 'major', note: 'IV to I. Softer, a gentle "amen" close. Good for a last line.' },
  { name: 'Question (half)', numerals: ['I', 'vi', 'IV', 'V'], mode: 'major', note: 'Stopping on V. Sounds unfinished, like a question; ends verses before a chorus.' },
  { name: 'Surprise (deceptive)', numerals: ['IV', 'V', 'vi'], mode: 'major', note: 'V to vi instead of I. The ear expects home and gets a sad turn.' },
];

export const PROGRESSIONS: Example[] = [
  { name: 'The pop progression', numerals: ['I', 'V', 'vi', 'IV'], mode: 'major', note: 'Countless hits. Start it on vi (vi IV I V) for a moodier version.' },
  { name: '50s doo-wop', numerals: ['I', 'vi', 'IV', 'V'], mode: 'major', note: 'Sweet and nostalgic; ballads and early rock and roll.' },
  { name: 'Jazz turnaround', numerals: ['ii7', 'V7', 'Imaj7'], mode: 'major', note: 'Each chord is a fifth above the next: the circle of fifths in miniature.' },
  { name: 'Minor descent', numerals: ['i', 'VII', 'VI', 'v'], mode: 'minor', note: 'The bass walks down step by step. Dramatic; flamenco and rock.' },
  { name: '12-bar blues', numerals: ['I7', 'I7', 'I7', 'I7', 'IV7', 'IV7', 'I7', 'I7', 'V7', 'IV7', 'I7', 'V7'], mode: 'major', note: 'Twelve bars, three chords, all dominant 7ths. The root of rock, R&B and blues.' },
  { name: 'Borrowed lift', numerals: ['I', 'bVII', 'IV', 'I'], mode: 'major', note: 'bVII comes from the minor key. Big, open rock sound.' },
];

// Modes as semitones above their own root, with the note that sets each apart from major or minor.
export interface ModeInfo { name: string; semis: number[]; vs: string; feel: string }
export const MODES: ModeInfo[] = [
  { name: 'Ionian (major)', semis: [0, 2, 4, 5, 7, 9, 11], vs: 'The major scale itself.', feel: 'Bright, settled.' },
  { name: 'Dorian', semis: [0, 2, 3, 5, 7, 9, 10], vs: 'Minor with a raised 6th.', feel: 'Minor but hopeful; funk, soul, folk.' },
  { name: 'Phrygian', semis: [0, 1, 3, 5, 7, 8, 10], vs: 'Minor with a flat 2nd.', feel: 'Dark, Spanish, metal.' },
  { name: 'Lydian', semis: [0, 2, 4, 6, 7, 9, 11], vs: 'Major with a raised 4th.', feel: 'Floating, dreamy; film scores.' },
  { name: 'Mixolydian', semis: [0, 2, 4, 5, 7, 9, 10], vs: 'Major with a flat 7th.', feel: 'Bluesy major; classic rock, country.' },
  { name: 'Aeolian (minor)', semis: [0, 2, 3, 5, 7, 8, 10], vs: 'The natural minor scale.', feel: 'Sad, serious.' },
  { name: 'Locrian', semis: [0, 1, 3, 5, 6, 8, 10], vs: 'Minor with a flat 2nd and flat 5th.', feel: 'Unstable; rarely a home key.' },
];

/** Whole and half steps between the notes of a scale, closing back to the octave: major = W W H W W W H. */
export function steps(semis: number[]): string[] {
  return semis.map((s, i) => ((semis[i + 1] ?? 12) - s === 2 ? 'W' : (semis[i + 1] ?? 12) - s === 1 ? 'H' : `${(semis[i + 1] ?? 12) - s}`));
}
