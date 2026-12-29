// Guitar chord shapes for every root and chord type: open shapes where they exist, plus movable
// forms that slide to any root: E and G shapes (root on the 6th string), A and C shapes (5th), D shapes (4th),
// and three-string major and minor triads on the thin strings.
// Strings run low E to high E. A fret of -1 is a string not played; finger 0 is open or not played.

export const TUNING = [40, 45, 50, 55, 59, 64]; // E2 A2 D3 G3 B3 E4 (MIDI)
export const BASS_TUNING = [28, 33, 38, 43]; // E1 A1 D2 G2: the guitar's four low strings, an octave down
export const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

export interface Quality { id: string; label: string; intervals: number[]; formula: string }
// intervals: semitones above the root (9ths written as 2). The first two are what every shape must have.
export const QUALITIES: Quality[] = [
  { id: '', label: 'Major', intervals: [0, 4, 7], formula: 'R 3 5' },
  { id: 'm', label: 'Minor', intervals: [0, 3, 7], formula: 'R b3 5' },
  { id: '5', label: 'Power (5)', intervals: [0, 7], formula: 'R 5' },
  { id: '6', label: '6', intervals: [0, 4, 7, 9], formula: 'R 3 5 6' },
  { id: 'm6', label: 'Minor 6', intervals: [0, 3, 7, 9], formula: 'R b3 5 6' },
  { id: '7', label: '7', intervals: [0, 4, 7, 10], formula: 'R 3 5 b7' },
  { id: 'maj7', label: 'Major 7', intervals: [0, 4, 7, 11], formula: 'R 3 5 7' },
  { id: 'm7', label: 'Minor 7', intervals: [0, 3, 7, 10], formula: 'R b3 5 b7' },
  { id: '9', label: '9', intervals: [0, 4, 7, 10, 2], formula: 'R 3 5 b7 9' },
  { id: 'maj9', label: 'Major 9', intervals: [0, 4, 7, 11, 2], formula: 'R 3 5 7 9' },
  { id: 'm9', label: 'Minor 9', intervals: [0, 3, 7, 10, 2], formula: 'R b3 5 b7 9' },
  { id: '13', label: '13', intervals: [0, 4, 7, 10, 2, 9], formula: 'R 3 5 b7 9 13' },
  { id: 'sus2', label: 'Sus 2', intervals: [0, 2, 7], formula: 'R 2 5' },
  { id: 'sus4', label: 'Sus 4', intervals: [0, 5, 7], formula: 'R 4 5' },
  { id: '7sus4', label: '7 sus 4', intervals: [0, 5, 7, 10], formula: 'R 4 5 b7' },
  { id: 'add9', label: 'Add 9', intervals: [0, 4, 7, 2], formula: 'R 3 5 9' },
  { id: 'dim', label: 'Diminished', intervals: [0, 3, 6], formula: 'R b3 b5' },
  { id: 'dim7', label: 'Diminished 7', intervals: [0, 3, 6, 9], formula: 'R b3 b5 bb7' },
  { id: 'm7b5', label: 'Half-diminished', intervals: [0, 3, 6, 10], formula: 'R b3 b5 b7' },
  { id: 'aug', label: 'Augmented', intervals: [0, 4, 8], formula: 'R 3 #5' },
];

type Shape = [frets: (number | null)[], fingers: number[]];
const X = null;
// Movable shapes: fret offsets from the root's fret on the 6th string (E) or 5th string (A).
const E_SHAPES: Record<string, Shape> = {
  '': [[0, 2, 2, 1, 0, 0], [1, 3, 4, 2, 1, 1]],
  m: [[0, 2, 2, 0, 0, 0], [1, 3, 4, 1, 1, 1]],
  '5': [[0, 2, 2, X, X, X], [1, 3, 4, 0, 0, 0]],
  '6': [[0, X, -1, 1, 0, X], [2, 0, 1, 4, 3, 0]],
  m6: [[0, X, -1, 0, 0, X], [2, 0, 1, 3, 4, 0]],
  '7': [[0, 2, 0, 1, 0, 0], [1, 3, 1, 2, 1, 1]],
  maj7: [[0, X, 1, 1, 0, X], [1, 0, 3, 4, 2, 0]],
  m7: [[0, 2, 0, 0, 0, 0], [1, 3, 1, 1, 1, 1]],
  sus4: [[0, 2, 2, 2, 0, 0], [1, 2, 3, 4, 1, 1]],
  '7sus4': [[0, 2, 0, 2, 0, 0], [1, 3, 1, 4, 1, 1]],
  '9': [[0, 2, 0, 1, 0, 2], [1, 3, 1, 2, 1, 4]],
  maj9: [[0, X, 1, 1, 0, 2], [1, 0, 2, 3, 1, 4]],
  m9: [[0, 2, 0, 0, 0, 2], [1, 3, 1, 1, 1, 4]],
  '13': [[0, X, 0, 1, 2, X], [1, 0, 1, 2, 3, 0]],
  sus2: [[0, 2, 4, 4, 0, 0], [1, 2, 3, 4, 1, 1]],
  dim: [[0, 1, 2, 0, X, X], [1, 2, 3, 1, 0, 0]],
  aug: [[0, X, 2, 1, 1, X], [1, 0, 4, 2, 3, 0]],
  dim7: [[0, X, -1, 0, -1, X], [2, 0, 1, 3, 1, 0]],
  m7b5: [[0, X, 0, 0, -1, X], [2, 0, 3, 4, 1, 0]],
};
const A_SHAPES: Record<string, Shape> = {
  '': [[X, 0, 2, 2, 2, 0], [0, 1, 3, 3, 3, 1]],
  m: [[X, 0, 2, 2, 1, 0], [0, 1, 3, 4, 2, 1]],
  '5': [[X, 0, 2, 2, X, X], [0, 1, 3, 4, 0, 0]],
  '6': [[X, 0, 2, 2, 2, 2], [0, 1, 3, 3, 3, 3]],
  m6: [[X, 0, -2, -1, -2, X], [0, 3, 1, 2, 1, 0]],
  '7': [[X, 0, 2, 0, 2, 0], [0, 1, 3, 1, 4, 1]],
  maj7: [[X, 0, 2, 1, 2, 0], [0, 1, 3, 2, 4, 1]],
  m7: [[X, 0, 2, 0, 1, 0], [0, 1, 3, 1, 2, 1]],
  '9': [[X, 0, -1, 0, 0, 0], [0, 2, 1, 3, 3, 3]],
  maj9: [[X, 0, -1, 1, 0, X], [0, 2, 1, 4, 3, 0]],
  m9: [[X, 0, -2, 0, 0, X], [0, 2, 1, 3, 4, 0]],
  '13': [[X, 0, -1, 0, 2, 2], [0, 2, 1, 3, 4, 4]],
  sus2: [[X, 0, 2, 2, 0, 0], [0, 1, 3, 4, 1, 1]],
  sus4: [[X, 0, 2, 2, 3, 0], [0, 1, 2, 3, 4, 1]],
  '7sus4': [[X, 0, 2, 0, 3, 0], [0, 1, 3, 1, 4, 1]],
  add9: [[X, 0, 2, 4, 2, X], [0, 1, 2, 4, 3, 0]],
  dim: [[X, 0, 1, 2, 1, X], [0, 1, 2, 4, 3, 0]],
  dim7: [[X, 0, 1, -1, 1, X], [0, 2, 3, 1, 4, 0]],
  m7b5: [[X, 0, 1, 0, 1, X], [0, 1, 3, 2, 4, 0]],
  aug: [[X, 0, -1, -2, -2, X], [0, 4, 3, 1, 2, 0]],
};
// Root on the 5th string, the rest of the hand behind it.
const C_SHAPES: Record<string, Shape> = {
  '': [[X, 0, -1, -3, -2, -3], [0, 4, 3, 1, 2, 1]],
  m: [[X, 0, -2, -3, -2, X], [0, 4, 2, 1, 3, 0]],
  '6': [[X, 0, -1, -1, -2, X], [0, 4, 2, 3, 1, 0]],
  '7': [[X, 0, -1, 0, -2, X], [0, 3, 2, 4, 1, 0]],
  maj7: [[X, 0, -1, -3, -3, -3], [0, 4, 3, 1, 1, 1]],
  sus2: [[X, 0, -3, -3, -2, X], [0, 4, 1, 1, 2, 0]],
  sus4: [[X, 0, 0, -3, -2, X], [0, 3, 4, 1, 2, 0]],
  add9: [[X, 0, -1, -3, 0, X], [0, 3, 2, 1, 4, 0]],
};
// Root on the 6th string, the rest of the hand behind it.
const G_SHAPES: Record<string, Shape> = {
  '': [[0, -1, -3, -3, -3, 0], [3, 2, 1, 1, 1, 4]],
  m: [[0, -2, -3, -3, X, X], [4, 2, 1, 1, 0, 0]],
  '6': [[0, -1, -3, -3, -3, -3], [4, 3, 1, 1, 1, 1]],
  '7': [[0, -1, -3, -3, -3, -2], [4, 3, 1, 1, 1, 2]],
  maj7: [[0, -1, -3, -3, -3, -1], [4, 2, 1, 1, 1, 3]],
};
// Root on the 4th string: small, bright, no low strings.
const D_SHAPES: Record<string, Shape> = {
  '': [[X, X, 0, 2, 3, 2], [0, 0, 1, 2, 4, 3]],
  m: [[X, X, 0, 2, 3, 1], [0, 0, 1, 3, 4, 2]],
  '5': [[X, X, 0, 2, 3, X], [0, 0, 1, 3, 4, 0]],
  '6': [[X, X, 0, 2, 0, 2], [0, 0, 1, 3, 1, 4]],
  m6: [[X, X, 0, 2, 0, 1], [0, 0, 1, 3, 1, 2]],
  '7': [[X, X, 0, 2, 1, 2], [0, 0, 1, 3, 2, 4]],
  maj7: [[X, X, 0, 2, 2, 2], [0, 0, 1, 3, 3, 3]],
  m7: [[X, X, 0, 2, 1, 1], [0, 0, 1, 3, 2, 2]],
  '9': [[X, X, 0, -1, 1, 0], [0, 0, 2, 1, 4, 3]],
  maj9: [[X, X, 0, -1, 2, 0], [0, 0, 2, 1, 4, 3]],
  m9: [[X, X, 0, -2, 1, 0], [0, 0, 2, 1, 4, 3]],
  sus2: [[X, X, 0, 2, 3, 0], [0, 0, 1, 3, 4, 1]],
  sus4: [[X, X, 0, 2, 3, 3], [0, 0, 1, 2, 3, 4]],
  '7sus4': [[X, X, 0, 2, 1, 3], [0, 0, 1, 3, 2, 4]],
  add9: [[X, X, 0, -1, -2, 0], [0, 0, 3, 2, 1, 4]],
  dim: [[X, X, 0, 1, 3, 1], [0, 0, 1, 2, 4, 3]],
  dim7: [[X, X, 0, 1, 0, 1], [0, 0, 1, 3, 2, 4]],
  m7b5: [[X, X, 0, 1, 1, 1], [0, 0, 1, 2, 3, 4]],
  aug: [[X, X, 0, -1, -1, -2], [0, 0, 4, 2, 3, 1]],
};
// Triads on the three thin strings, named by the note at the bottom. Offsets from the root's fret (G, high E, B string).
const SMALL: Record<string, [root: Shape, third: Shape, fifth: Shape]> = {
  '': [[[X, X, X, 0, 0, -2], [0, 0, 0, 3, 4, 1]], [[X, X, X, 1, 0, 0], [0, 0, 0, 2, 1, 1]], [[X, X, X, -1, 0, -1], [0, 0, 0, 1, 3, 2]]],
  m: [[[X, X, X, 0, -1, -2], [0, 0, 0, 3, 2, 1]], [[X, X, X, 0, 0, 0], [0, 0, 0, 1, 1, 1]], [[X, X, X, -1, 0, -2], [0, 0, 0, 2, 3, 1]]],
};
const TOP_FRET = 13; // the extra shapes stop where an acoustic guitar gets hard to reach
// Open shapes, at absolute frets, keyed by chord symbol.
const OPEN: Record<string, Shape> = {
  C: [[X, 3, 2, 0, 1, 0], [0, 3, 2, 0, 1, 0]],
  Cmaj7: [[X, 3, 2, 0, 0, 0], [0, 3, 2, 0, 0, 0]],
  C7: [[X, 3, 2, 3, 1, 0], [0, 3, 2, 4, 1, 0]],
  Cadd9: [[X, 3, 2, 0, 3, 0], [0, 2, 1, 0, 3, 0]],
  D: [[X, X, 0, 2, 3, 2], [0, 0, 0, 1, 3, 2]],
  Dm: [[X, X, 0, 2, 3, 1], [0, 0, 0, 2, 3, 1]],
  D7: [[X, X, 0, 2, 1, 2], [0, 0, 0, 2, 1, 3]],
  Dmaj7: [[X, X, 0, 2, 2, 2], [0, 0, 0, 1, 1, 1]],
  Dm7: [[X, X, 0, 2, 1, 1], [0, 0, 0, 2, 1, 1]],
  Dsus2: [[X, X, 0, 2, 3, 0], [0, 0, 0, 1, 3, 0]],
  Dsus4: [[X, X, 0, 2, 3, 3], [0, 0, 0, 1, 3, 4]],
  E: [[0, 2, 2, 1, 0, 0], [0, 2, 3, 1, 0, 0]],
  Em: [[0, 2, 2, 0, 0, 0], [0, 2, 3, 0, 0, 0]],
  E7: [[0, 2, 0, 1, 0, 0], [0, 2, 0, 1, 0, 0]],
  Em7: [[0, 2, 0, 0, 0, 0], [0, 2, 0, 0, 0, 0]],
  Emaj7: [[0, 2, 1, 1, 0, 0], [0, 3, 1, 2, 0, 0]],
  Esus4: [[0, 2, 2, 2, 0, 0], [0, 2, 3, 4, 0, 0]],
  E5: [[0, 2, 2, X, X, X], [0, 1, 2, 0, 0, 0]],
  Fmaj7: [[X, X, 3, 2, 1, 0], [0, 0, 3, 2, 1, 0]],
  G: [[3, 2, 0, 0, 0, 3], [2, 1, 0, 0, 0, 3]],
  G7: [[3, 2, 0, 0, 0, 1], [3, 2, 0, 0, 0, 1]],
  Gmaj7: [[3, 2, 0, 0, 0, 2], [3, 2, 0, 0, 0, 1]],
  G6: [[3, 2, 0, 0, 0, 0], [2, 1, 0, 0, 0, 0]],
  A: [[X, 0, 2, 2, 2, 0], [0, 0, 1, 2, 3, 0]],
  Am: [[X, 0, 2, 2, 1, 0], [0, 0, 2, 3, 1, 0]],
  A7: [[X, 0, 2, 0, 2, 0], [0, 0, 2, 0, 3, 0]],
  Amaj7: [[X, 0, 2, 1, 2, 0], [0, 0, 2, 1, 3, 0]],
  Am7: [[X, 0, 2, 0, 1, 0], [0, 0, 2, 0, 1, 0]],
  Asus2: [[X, 0, 2, 2, 0, 0], [0, 0, 1, 2, 0, 0]],
  Asus4: [[X, 0, 2, 2, 3, 0], [0, 0, 1, 2, 3, 0]],
  A5: [[X, 0, 2, 2, X, X], [0, 0, 1, 2, 0, 0]],
  B7: [[X, 2, 1, 2, 0, 2], [0, 2, 1, 3, 0, 4]],
};

export interface Voicing { kind: 'Open' | `${'E' | 'A' | 'C' | 'G' | 'D'} shape` | `Small, ${'root' | '3rd' | '5th'} low`; frets: number[]; fingers: number[]; base: number; barre?: { fret: number; from: number; to: number } }

function make(kind: Voicing['kind'], frets: number[], fingers: number[]): Voicing {
  const played = frets.filter((f) => f > 0);
  const top = Math.max(0, ...played);
  const base = top <= 4 ? 1 : Math.min(...played);
  // A barre: finger 1 on two or more strings at the same fret.
  const ones = fingers.map((f, s) => (f === 1 ? s : -1)).filter((s) => s >= 0);
  const barre = ones.length > 1 && ones.every((s) => frets[s] === frets[ones[0]])
    ? { fret: frets[ones[0]], from: ones[0], to: ones[ones.length - 1] } : undefined;
  return { kind, frets, fingers, base, barre };
}

function movable(shape: Shape | undefined, kind: Voicing['kind'], rootFret: number): Voicing | undefined {
  if (!shape) return undefined;
  const lowest = Math.min(...shape[0].filter((o): o is number => o !== null));
  const r = rootFret + lowest < 1 ? rootFret + 12 : rootFret; // slide up an octave rather than below the nut
  return make(kind, shape[0].map((o) => (o === null ? -1 : r + o)), shape[1]);
}

/** Every way this app offers to play a chord: the open shape (if any), the E and A shapes, then the
 *  C, G, D and small shapes. Each group runs from the lowest fret up. */
export function voicings(rootPc: number, quality: string): Voicing[] {
  const out: Voicing[] = [];
  const open = OPEN[NOTE_NAMES[rootPc] + quality];
  if (open) out.push(make('Open', open[0].map((f) => f ?? -1), open[1]));
  const e = movable(E_SHAPES[quality], 'E shape', (rootPc - 4 + 12) % 12);
  const a = movable(A_SHAPES[quality], 'A shape', (rootPc - 9 + 12) % 12);
  for (const v of [e, a].filter((x): x is Voicing => !!x).sort((x, y) => x.base - y.base)) {
    if (!out.some((o) => o.frets.join() === v.frets.join())) out.push(v);
  }
  const fret = (openPc: number) => (rootPc - openPc + 12) % 12;
  const [root, third, fifth] = SMALL[quality] ?? [];
  const more = [
    movable(C_SHAPES[quality], 'C shape', fret(9)), movable(G_SHAPES[quality], 'G shape', fret(4)), movable(D_SHAPES[quality], 'D shape', fret(2)),
    movable(root, 'Small, root low', fret(7)), movable(third, 'Small, 3rd low', fret(4)), movable(fifth, 'Small, 5th low', fret(11)),
  ];
  out.push(...more.filter((v): v is Voicing => !!v && Math.max(...v.frets) <= TOP_FRET).sort((x, y) => x.base - y.base));
  return out;
}

/** MIDI notes a voicing sounds, low string first. */
export function voicingNotes(v: Voicing): number[] {
  return v.frets.flatMap((f, s) => (f < 0 ? [] : [TUNING[s] + f]));
}
