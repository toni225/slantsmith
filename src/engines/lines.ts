// Guitar riffs and bass lines: patterns written as chord degrees, so one pattern fits any chord.
// Notation, one token per slot: R root, 2, 3 (minor 3rd on a minor chord), 4, 5, 6, b7, 8 (octave),
// a trailing + raises it an octave, "." joins notes played together (R.5 = a power chord),
// > is a half step below the next chord's root (a walking-bass approach), - is a rest.
import type { Meter } from './strum';

export type Instrument = 'guitar' | 'bass';
export interface LinePattern {
  id: string;
  instrument: Instrument;
  name: string;
  meter: Meter;
  notation: string;
  swing?: boolean;
  bpm: number;
  level: 'Starter' | 'Easy' | 'Medium' | 'Harder';
  feel: string;
  heardIn: string;
  how: string[];
  mistakes: string[];
}

export const LINES: LinePattern[] = [
  {
    id: 'bass-roots', instrument: 'bass', name: 'Root eighths', meter: '4/4', notation: 'R R R R R R R R', bpm: 110, level: 'Starter',
    feel: 'The chord\'s root, eight times a bar. It sounds simple and it is the backbone of rock and punk: the band leans on it.',
    heardIn: 'Punk, pop-punk, new wave and arena rock verses.',
    how: ['Pluck the root of each chord on every eighth note.', 'Alternate two fingers (or down-strokes with a pick for a harder edge).', 'Move to the next root right on beat 1; no early slides.'],
    mistakes: ['Letting notes ring into each other; lift slightly between notes.', 'Rushing; lock with the drummer\'s hi-hat.'],
  },
  {
    id: 'bass-root-five', instrument: 'bass', name: 'Root and fifth', meter: '4/4', notation: 'R - 5 - R - 5 -', bpm: 100, level: 'Starter',
    feel: 'Root on 1 and 3, fifth on 2 and 4: the two-beat bounce. The fifth adds movement without ever clashing.',
    heardIn: 'Country, bluegrass, polka, folk and early rock and roll.',
    how: ['Play the root on beat 1.', 'The fifth sits two frets up on the next string (or the string below, same fret).', 'Back to the root on 3, the fifth on 4.'],
    mistakes: ['Using the third instead; save it for fills.', 'Playing too long; short notes give the bounce.'],
  },
  {
    id: 'bass-octave', instrument: 'bass', name: 'Disco octaves', meter: '4/4', notation: 'R 8 R 8 R 8 R 8', bpm: 118, level: 'Easy',
    feel: 'Root low, root high, back and forth in eighths. Bouncy and danceable, it doubles the kick and the hi-hat at once.',
    heardIn: 'Disco, nu-disco, dance-pop and funk.',
    how: ['Root with your first finger, octave two strings up and two frets higher with your third or fourth finger.', 'Keep the hand still and rock between the two notes.', 'Mute the low note as you play the high one so they don\'t blur.'],
    mistakes: ['Playing the octave as loud as the root; the low note leads.', 'Stretching with the hand; let the fingers do it.'],
  },
  {
    id: 'bass-walk', instrument: 'bass', name: 'Walking bass', meter: '4/4', notation: 'R 3 5 >', bpm: 120, level: 'Medium',
    feel: 'A note on every beat, climbing through the chord, then a half step into the next chord\'s root. It never stops moving.',
    heardIn: 'Jazz, swing, rockabilly and blues.',
    how: ['Beat 1: the root. Beats 2 and 3: the third and fifth.', 'Beat 4: one fret below where the next chord starts, then land on it.', 'Keep every note the same length and loudness.'],
    mistakes: ['Losing the root on beat 1; it tells the ear where you are.', 'Stopping for a change; the walk carries through it.'],
  },
  {
    id: 'bass-motown', instrument: 'bass', name: 'Motown climb', meter: '4/4', notation: 'R - R 3 5 6 b7 8', bpm: 105, level: 'Medium',
    feel: 'Hold the root, then climb the chord up to the octave. Melodic and joyful; the bass becomes a second voice.',
    heardIn: 'Soul, Motown, classic R&B and 60s pop.',
    how: ['Root on 1, again on the "&" of 2.', 'Then step up: third, fifth, sixth, flat seventh, octave.', 'On a minor chord the third drops a fret automatically here.'],
    mistakes: ['Playing it on every bar; save it for turnarounds.', 'Rushing the climb; each step gets the same time.'],
  },
  {
    id: 'bass-reggae', instrument: 'bass', name: 'One drop', meter: '4/4', notation: 'R - - 5 8 - 5 -', bpm: 75, level: 'Easy',
    feel: 'Round, low notes with space between. The bass is the melody in reggae; the gaps are as important as the notes.',
    heardIn: 'Reggae, dub, lovers rock and roots music.',
    how: ['Play near the neck for a round, warm tone.', 'Root on 1, then the fifth, octave and fifth on the off-beats.', 'Let each note fade before the next; don\'t fill the holes.'],
    mistakes: ['Busy playing; less is more.', 'Bright tone; roll it off or pluck nearer the neck.'],
  },
  {
    id: 'bass-funk', instrument: 'bass', name: 'Funk sixteenths', meter: '4/4', notation: 'R - 8 - - R b7 8 - R - 5 - 8 b7 5', bpm: 92, level: 'Harder',
    feel: 'Syncopated sixteenths jumping between root, octave and flat seventh. Tight, percussive, built to make people move.',
    heardIn: 'Funk, disco, neo-soul and slap-bass pop.',
    how: ['Count "1 e & a" and play exactly where the notes are; the rests are part of the groove.', 'Mute with the fretting hand between notes so every note is short.', 'Start at half speed with a metronome.'],
    mistakes: ['Long notes that blur the rhythm.', 'Speeding up in the busy part of the bar.'],
  },
  {
    id: 'gtr-power', instrument: 'guitar', name: 'Power-chord chug', meter: '4/4', notation: 'R.5 R.5 R.5 R.5 R.5 R.5 R.5 R.5', bpm: 120, level: 'Starter',
    feel: 'Root and fifth only, eighth notes, palm muted. Neither major nor minor, so it fits any chord: the sound of rock.',
    heardIn: 'Rock, punk, grunge and metal.',
    how: ['Root on the low E or A string, fifth two frets up on the next string.', 'Rest the edge of your picking hand on the strings by the bridge (palm mute).', 'All down-strokes for a heavier sound.'],
    mistakes: ['Hitting the strings you\'re not fretting; mute them with your fretting fingers.', 'Muting too hard so the notes die.'],
  },
  {
    id: 'gtr-boogie', instrument: 'guitar', name: 'Boogie shuffle', meter: '4/4', notation: 'R.5 R.5 R.6 R.6 R.b7 R.b7 R.6 R.6', swing: true, bpm: 100, level: 'Medium',
    feel: 'The classic blues riff: root stays put while the top note rocks from fifth to sixth to flat seventh. Swung and rolling.',
    heardIn: 'Blues, boogie-woogie, rock and roll and blues-rock.',
    how: ['Hold the root with your first finger on the low string.', 'Fifth with your third finger, sixth with your fourth, then stretch for the flat seventh.', 'Swing it: long-short, long-short.'],
    mistakes: ['Playing it straight; it needs the swing.', 'Lifting the first finger; it stays down the whole time.'],
  },
  {
    id: 'gtr-arp', instrument: 'guitar', name: 'Arpeggio ballad', meter: '4/4', notation: 'R 5 8 3+ 5+ 3+ 8 5', bpm: 80, level: 'Easy',
    feel: 'The chord played one note at a time, up and back down. Gentle and shimmering; it lets every note of the chord ring.',
    heardIn: 'Ballads, indie, 80s rock intros and worship songs.',
    how: ['Hold the whole chord shape down; let notes ring into each other.', 'Pick root, fifth, octave, then up to the high strings and back down.', 'Keep it even; a little delay or chorus suits it.'],
    mistakes: ['Lifting fingers so notes cut off.', 'Accenting the high notes; keep the line smooth.'],
  },
  {
    id: 'gtr-travis', instrument: 'guitar', name: 'Travis picking', meter: '4/4', notation: 'R 3+ 5 8 R 3+ 5 8', bpm: 90, level: 'Harder',
    feel: 'The thumb keeps a steady bass on every beat while the fingers pick higher notes in between. A full band\'s worth from one guitar.',
    heardIn: 'Folk, country fingerstyle and singer-songwriter music.',
    how: ['Thumb: root and fifth on the beats, alternating.', 'Fingers: higher chord notes on the "&"s.', 'Learn the thumb part alone until it\'s automatic, then add the fingers.'],
    mistakes: ['Thumb drifting off the beat when the fingers join.', 'Fingers louder than the thumb; the bass carries it.'],
  },
  {
    id: 'gtr-funk', instrument: 'guitar', name: 'Funk single-note riff', meter: '4/4', notation: 'R+ - b7 8 - 5 - b7', bpm: 95, level: 'Medium',
    feel: 'Short single notes with gaps, high on the neck, interlocking with the bass. Dry and rhythmic.',
    heardIn: 'Funk, disco and modern R&B.',
    how: ['Play every note short; release the fret right after picking.', 'Keep your picking hand moving in sixteenths even through the rests.', 'Clean tone, maybe a touch of compression.'],
    mistakes: ['Letting notes sustain.', 'Playing too loud against the bass.'],
  },
  {
    id: 'gtr-rnr', instrument: 'guitar', name: 'Rock and roll rhythm', meter: '4/4', notation: 'R.5 R.6 R.5 R.6 R.5 R.6 R.5 R.6', bpm: 150, level: 'Easy',
    feel: 'The straight-eighth cousin of the boogie: fifth and sixth trading on top of the root. Fast, bright, unstoppable.',
    heardIn: '50s rock and roll, rockabilly and pub rock.',
    how: ['Same hand shape as the power chord; reach the sixth with your fourth finger.', 'Even eighth notes, all down-strokes if you can keep up.', 'Move the shape with each chord change.'],
    mistakes: ['Tension in the stretching hand; keep the thumb behind the neck.', 'Swinging it; this one is straight.'],
  },
];

const DEGREE: Record<string, number> = { R: 0, '2': 2, '4': 5, '5': 7, '6': 9, b7: 10, '8': 12 };
const OPEN: Record<Instrument, number[]> = { bass: [28, 33, 38, 43], guitar: [40, 45, 50, 55, 59, 64] }; // E1-G2, E2-E4 (MIDI)

/** MIDI notes for each slot of a pattern over a chord (its root's pitch class, minor or not), [] for a rest. */
export function lineNotes(p: LinePattern, rootPc: number, minor: boolean, nextRootPc: number): number[][] {
  const low = OPEN[p.instrument][0] + ((rootPc - 4 + 12) % 12); // the root, lowest on the low E string
  return p.notation.split(/\s+/).map((tok) => {
    if (tok === '-') return [];
    if (tok === '>') {
      const target = low + ((nextRootPc - rootPc + 12) % 12); // next root, at or above this one
      return [target - 1 < low - 2 ? target + 11 : target - 1];
    }
    return tok.split('.').map((t) => {
      const up = t.endsWith('+') ? 12 : 0;
      const d = t.replace('+', '');
      return low + up + (d === '3' ? (minor ? 3 : 4) : DEGREE[d]);
    });
  });
}

/**
 * Where to play each note: [string index from the lowest, fret]. Notes stay near the root's fret
 * (a four-fret box from it). shortcut: one fixed box per chord, no shifting mid-bar; upgrade if a pattern needs a wider reach.
 */
export function tab(notes: number[][], instrument: Instrument): [number, number][][] {
  const open = OPEN[instrument];
  const first = notes.flat()[0];
  if (first === undefined) return notes.map(() => []);
  // The box starts where the lowest note sits on the low string, or the next string if that's past fret 7.
  const anchor = first - open[0] <= 7 ? first - open[0] : first - open[1];
  return notes.map((chord) => {
    const used = new Set<number>();
    return chord.map((m) => {
      let best: [number, number] = [0, m - open[0]], score = Infinity;
      open.forEach((o, s) => {
        const f = m - o;
        if (f < 0 || f > 20 || used.has(s)) return;
        const d = f < anchor - 1 ? anchor - 1 - f : f > anchor + 4 ? f - anchor - 4 : 0;
        const sc = d * 10 + s; // in the box first, then the lower string
        if (sc < score) { score = sc; best = [s, f]; }
      });
      used.add(best[0]);
      return best;
    });
  });
}
