// Strumming patterns: what each slot of a bar does, how to count it, and when each slot sounds.
// Notation, one token per slot: D down, U up, X muted down-strum (a "chuck"), B bass note alone,
// - a miss (the hand keeps moving but doesn't touch the strings). A trailing ! is an accent.

export type Stroke = 'D' | 'U' | 'X' | 'B' | '-';
export type Meter = '4/4' | '3/4' | '6/8';
export interface Slot { stroke: Stroke; accent: boolean; count: string; onBeat: boolean }
export interface StrumPattern {
  id: string;
  name: string;
  meter: Meter;
  notation: string;
  swing?: boolean; // off-beat eighths land late (2/3 of the beat), the shuffle feel
  bpm: number; // a good tempo to start practising at
  level: 'Starter' | 'Easy' | 'Medium' | 'Harder';
  feel: string;
  heardIn: string;
  how: string[]; // how to play it, step by step
  mistakes: string[];
}

const BEATS: Record<Meter, number> = { '4/4': 4, '3/4': 3, '6/8': 2 };

export const PATTERNS: StrumPattern[] = [
  {
    id: 'quarters', name: 'Four on the floor', meter: '4/4', notation: 'D - D - D - D -', bpm: 80, level: 'Starter',
    feel: 'Plain and solid: one down-strum on every beat. It leaves room for the voice and makes any song sound sure of itself.',
    heardIn: 'Punk verses, folk singalongs, slow builds before a chorus, and the first song anyone learns.',
    how: [
      'Count "1 2 3 4" out loud and strum down on each number.',
      'Move your hand up between beats without touching the strings, so the motion never stops.',
      'Change chords on the "4": lift your fingers early and let that strum be a little loose.',
    ],
    mistakes: ['Stopping the hand between strums, which makes the timing drift.', 'Strumming from the elbow; let the wrist do most of the work.'],
  },
  {
    id: 'eighths', name: 'Straight eighths', meter: '4/4', notation: 'D U D U D U D U', bpm: 80, level: 'Starter',
    feel: 'Steady and driving: the hand goes down on the beat and up on every "and". Every other pattern here is this one with some strums left out.',
    heardIn: 'Pop, rock, worship and campfire songs, anywhere a song needs to keep moving.',
    how: [
      'Count "1 & 2 & 3 & 4 &". Down on the numbers, up on the "&"s.',
      'Keep the down-strums a little louder; up-strums only need the top three or four strings.',
      'Once it feels even, try it at a whisper and then at full strength without changing the speed.',
    ],
    mistakes: ['Rushing the up-strums so the bar sounds lopsided.', 'Gripping the pick hard; hold it just firmly enough not to drop it.'],
  },
  {
    id: 'folk', name: 'The campfire strum', meter: '4/4', notation: 'D - D U - U D U', bpm: 90, level: 'Easy',
    feel: 'Bouncy, with a little push: the missed down-strum on beat 3 makes the up-strum around it jump out. If one pattern fits most songs, this is it.',
    heardIn: 'Acoustic pop, folk, country and singer-songwriter tunes, on thousands of records.',
    how: [
      'Start from straight eighths and keep the hand moving the whole time.',
      'Miss the strings on the "&" of 1 and on beat 3; the hand still swings through, just above them.',
      'Say it as "down, down-up, up-down-up" until it sits in your hand.',
    ],
    mistakes: ['Stopping the hand on the missed beat 3, which kills the bounce.', 'Playing the two up-strums around beat 3 as loud as the downs.'],
  },
  {
    id: 'rock', name: 'Driving rock', meter: '4/4', notation: 'D D! D D! D D! D D!', bpm: 120, level: 'Easy',
    feel: 'All down-strums in eighths, the backbeat (2 and 4) leaned on. Heavy and even, the way a rhythm guitarist locks in with the drums.',
    heardIn: 'Rock, punk and power-pop verses, often with palm muting.',
    how: [
      'Strum down twice per beat; the hand comes back up without touching the strings.',
      'Hit a little harder on beats 2 and 4, where the snare drum would be.',
      'For a tighter sound, rest the side of your strumming hand lightly on the strings near the bridge (palm muting).',
    ],
    mistakes: ['Tensing the forearm at faster tempos; keep it loose and small.', 'Letting the accents speed up the beat.'],
  },
  {
    id: 'island', name: 'Island skank', meter: '4/4', notation: '- X - X - X - X', bpm: 75, level: 'Easy',
    feel: 'Only the off-beats: a short, choked chord on every "and". The empty beats are the point; the bass and drums own them.',
    heardIn: 'Reggae, ska (played faster) and island pop.',
    how: [
      'Count "1 & 2 & 3 & 4 &" and play only on the "&"s.',
      'Strum, then right away loosen your fretting fingers (or touch the strings with your palm) so the chord stops short.',
      'Keep it light; this part sits behind the song.',
    ],
    mistakes: ['Letting the chords ring, which turns it into mush.', 'Drifting onto the beat; tap your foot on the numbers to keep the gaps.'],
  },
  {
    id: 'country', name: 'Boom-chuck', meter: '4/4', notation: 'B - D U B - D U', bpm: 100, level: 'Medium',
    feel: 'A bass note on 1 and 3, a strum on 2 and 4: the guitar plays its own bass line and backbeat at once.',
    heardIn: 'Country, bluegrass, old-time and Johnny Cash-style train beats.',
    how: [
      'On beat 1, pick only the chord\'s lowest root string.',
      'Strum the rest of the chord down-up on beat 2.',
      'On beat 3 pick a different bass string (the fifth of the chord), then strum again on 4.',
    ],
    mistakes: ['Hitting the whole chord on the bass beats.', 'Bass notes too quiet; they carry the song.'],
  },
  {
    id: 'shuffle', name: 'Blues shuffle', meter: '4/4', notation: 'D - D U D U D U', swing: true, bpm: 90, level: 'Medium',
    feel: 'Swung: each "and" lands late, so the beat goes long-short, long-short. Lazy and rolling.',
    heardIn: 'Blues, early rock and roll, swing and boogie.',
    how: [
      'Say "hump-ty dump-ty": the long syllable is the beat, the short one is the late "&".',
      'Keep the same hand motion as straight eighths, just wait a little longer before each up-strum.',
      'Play the Play button with this pattern to hear how late the "&"s fall.',
    ],
    mistakes: ['Swinging some "&"s and not others.', 'Over-swinging into a gallop; it should still feel like eighths.'],
  },
  {
    id: 'funk', name: 'Funk sixteenths', meter: '4/4', notation: 'D! - X U - U X - D - X U - U X U', bpm: 85, level: 'Harder',
    feel: 'Tight and percussive: the hand runs in sixteenths, mixing real chords with muted chucks. The guitar becomes part of the drum kit.',
    heardIn: 'Funk, disco, neo-soul and R&B.',
    how: [
      'Count "1 e & a 2 e & a...". The hand moves down on the numbers and "&"s, up on the "e"s and "a"s.',
      'For the X strums, loosen your fretting hand so the strings go dead and you hear a click.',
      'Start at half speed. Accuracy first; the groove comes from being even.',
    ],
    mistakes: ['Pressing too hard on the chucks so they ring.', 'Big strokes; small, fast wrist movements stay in time.'],
  },
  {
    id: 'ballad', name: 'Half-time ballad', meter: '4/4', notation: 'D - - - D - D U', bpm: 70, level: 'Easy',
    feel: 'Open and spacious: one big strum left to ring, then a short pick-up into the next bar. Feels slower than the tempo.',
    heardIn: 'Power ballads, slow choruses and emotional verses.',
    how: [
      'Strum on beat 1 and let it ring through beat 2.',
      'Strum on beat 3, then a quick down-up on 4 "&" to lead into the next bar.',
      'Use the ringing space for the vocal; don\'t fill it.',
    ],
    mistakes: ['Cutting the long strum short by moving fingers too early.', 'Speeding up in the empty space.'],
  },
  {
    id: 'waltz', name: 'Waltz', meter: '3/4', notation: 'D! - D U D U', bpm: 90, level: 'Easy',
    feel: 'Three beats, the first leaned on: ONE two three. Swaying and lilting.',
    heardIn: 'Waltzes, country ballads, Irish songs and lullabies.',
    how: [
      'Count "1 & 2 & 3 &".',
      'A strong down-strum on 1, then down-up on 2 and 3.',
      'For an old-time feel, play a bass note on 1 instead of a full strum.',
    ],
    mistakes: ['Slipping into four beats a bar out of habit.', 'Equal weight on all three beats, which loses the sway.'],
  },
  {
    id: 'six-eight', name: '6/8 rock ballad', meter: '6/8', notation: 'D! - U D U U', bpm: 60, level: 'Medium',
    feel: 'Two big beats, each split in three: ONE-and-a TWO-and-a. Rolling and soulful.',
    heardIn: '50s and 60s slow dances, soul ballads and many rock anthems.',
    how: [
      'Count "1 2 3 4 5 6", leaning on 1 and 4. The tempo here counts those two big beats.',
      'Keep the hand moving down-up-down-up through all six slots.',
      'Think of it as a waltz played twice per bar, the second half lighter.',
    ],
    mistakes: ['Counting it in 4 so the accents land in the wrong place.', 'Rushing the last two slots into the next bar.'],
  },
];

// Counts for a meter and slot count: 1 & 2 &, 1 e & a, or 1 2 3 4 5 6 for 6/8.
export function counts(meter: Meter, n: number): string[] {
  if (meter === '6/8') return Array.from({ length: n }, (_, i) => String(i + 1));
  const per = n / BEATS[meter];
  const sub = per === 4 ? ['', 'e', '&', 'a'] : per === 2 ? ['', '&'] : [''];
  return Array.from({ length: n }, (_, i) => (i % per === 0 ? String(i / per + 1) : sub[i % per]));
}

export function slots(p: StrumPattern): Slot[] {
  const tokens = p.notation.split(/\s+/);
  const c = counts(p.meter, tokens.length);
  const per = tokens.length / BEATS[p.meter];
  return tokens.map((t, i) => ({ stroke: t[0] as Stroke, accent: t.endsWith('!'), count: c[i], onBeat: i % per === 0 }));
}

/** Start of each slot in seconds from the start of the bar. bpm counts the meter's beats (6/8: the two big beats). */
export function slotTimes(p: Pick<StrumPattern, 'meter' | 'notation' | 'swing'>, bpm: number): number[] {
  const n = p.notation.split(/\s+/).length, per = n / BEATS[p.meter], beat = 60 / bpm;
  return Array.from({ length: n }, (_, i) => {
    const b = Math.floor(i / per), k = i % per;
    const late = p.swing && per === 2 && k === 1 ? 2 / 3 : k / per; // swung "&" lands two thirds of the way through
    return (b + late) * beat;
  });
}

export function barSeconds(p: Pick<StrumPattern, 'meter'>, bpm: number): number {
  return (BEATS[p.meter] * 60) / bpm;
}
