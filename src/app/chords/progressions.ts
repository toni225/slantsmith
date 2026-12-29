import type { Mode, Role } from '../../engines/chords';
import type { Genre } from './genres';

// Content for building progressions on the Chords page. Roman numerals throughout, so it all follows the key.

export const ROLE_NAME: Record<Role, string> = { home: 'Home', away: 'Away', tension: 'Tension' };
export const ROLE_NOTE: Record<Role, string> = {
  home: 'Rests. End a line or a section here.',
  away: 'Moves. Use it to leave home without strain.',
  tension: 'Pulls. The ear waits for home, so give it, or hold it back.',
};
// What usually comes after each: leave home, build tension, land.
export const ROLE_NEXT: Record<Role, Role> = { home: 'away', away: 'tension', tension: 'home' };

export interface Next { numeral: string; why: string }
export const NEXT: Record<Mode, Record<Role, Next[]>> = {
  major: {
    home: [
      { numeral: 'I', why: 'Full rest' },
      { numeral: 'vi', why: 'Softer, sadder rest; a surprise after V' },
      { numeral: 'Imaj7', why: 'Rest with a dreamy glow' },
      { numeral: 'Iadd9', why: 'Bright, modern ending' },
    ],
    away: [
      { numeral: 'IV', why: 'Opens up; the easiest way out' },
      { numeral: 'ii', why: 'Gentler; leads well into V' },
      { numeral: 'iv', why: 'Bittersweet, borrowed from minor' },
      { numeral: 'bVII', why: 'Wide, rock-style step' },
    ],
    tension: [
      { numeral: 'V', why: 'Clear pull' },
      { numeral: 'V7', why: 'Stronger pull' },
      { numeral: 'V7sus4', why: 'Soft pull; play V7 after it' },
      { numeral: 'vii°', why: 'Edgy; one step under home' },
    ],
  },
  minor: {
    home: [
      { numeral: 'i', why: 'Full rest' },
      { numeral: 'III', why: 'Brighter rest' },
      { numeral: 'iadd9', why: 'Rest with an ache' },
      { numeral: 'I', why: 'Turns major at the very end' },
    ],
    away: [
      { numeral: 'iv', why: 'Darker step out' },
      { numeral: 'VI', why: 'Wide and hopeful' },
      { numeral: 'ii°', why: 'Uneasy; leads well into V7' },
      { numeral: 'IV', why: 'Lifts; the Dorian sound' },
    ],
    tension: [
      { numeral: 'V7', why: 'Strongest pull' },
      { numeral: 'VII', why: 'Easy, rock-style pull' },
      { numeral: 'V7sus4', why: 'Soft pull; play V7 after it' },
      { numeral: '#vii°7', why: 'Dramatic; one half step under home' },
    ],
  },
};

// Other keys worth mixing with the one picked. semis: how far its home is above ours. dip: a short taste of it.
export interface KeyMix { semis: number; mode: Mode; where: string; note: string; dip: string[]; dipNote: string }
export const KEY_MIXES: Record<Mode, KeyMix[]> = {
  major: [
    { semis: 7, mode: 'major', where: 'One step clockwise', note: 'Brighter. The closest key: only one note changes.', dip: ['I', 'II7', 'V', 'I'], dipNote: 'The II7 is its V7. It makes V feel like a small arrival.' },
    { semis: 5, mode: 'major', where: 'One step back', note: 'Warmer and more relaxed. Only one note changes.', dip: ['I', 'bVII', 'IV', 'I'], dipNote: 'The bVII is its IV: the laid-back rock turn.' },
    { semis: 9, mode: 'minor', where: 'The minor inside', note: 'Same notes, sadder home. The smoothest change there is.', dip: ['I', 'III7', 'vi', 'IV'], dipNote: 'The III7 is its V7. It turns vi into a real landing.' },
    { semis: 0, mode: 'minor', where: 'Same root, minor', note: 'Bittersweet. Three steps back on the circle, but the same home note.', dip: ['I', 'IV', 'iv', 'I'], dipNote: 'IV turning minor before home: one falling half step does it all.' },
    { semis: 2, mode: 'major', where: 'Two steps clockwise', note: 'A clear lift. Good for a last chorus.', dip: ['I', 'II', 'IV', 'I'], dipNote: 'A major II floats: the Lydian sound.' },
    { semis: 3, mode: 'major', where: 'Three steps back', note: 'Bold and cinematic. No shared chords, so it sounds like a new scene.', dip: ['I', 'bIII', 'IV', 'I'], dipNote: 'The bIII is its home chord, dropped in for one hit.' },
    { semis: 1, mode: 'major', where: 'Half a step up', note: 'Far across the circle, no shared chords. The classic late-song lift.', dip: ['I', 'bII', 'V7', 'I'], dipNote: 'The bII leans on V7 for a dark, dramatic ending.' },
  ],
  minor: [
    { semis: 3, mode: 'major', where: 'The major outside', note: 'Same notes, brighter home. Lovely for a chorus.', dip: ['i', 'VI', 'III', 'VII'], dipNote: 'Land on III and the verse suddenly sounds hopeful.' },
    { semis: 7, mode: 'minor', where: 'One step clockwise', note: 'A little brighter. Only one note changes.', dip: ['i', 'IV', 'i', 'VII'], dipNote: 'The major IV belongs to it: the Dorian groove.' },
    { semis: 5, mode: 'minor', where: 'One step back', note: 'Darker and heavier. Only one note changes.', dip: ['i', 'bII', 'VII', 'i'], dipNote: 'The bII belongs to it: a Spanish, Phrygian shade.' },
    { semis: 0, mode: 'major', where: 'Same root, major', note: 'Sun through cloud. Same home note, new mood.', dip: ['i', 'VI', 'VII', 'I'], dipNote: 'Save the major home for the very last chord.' },
    { semis: 1, mode: 'minor', where: 'Half a step up', note: 'Far across the circle. Raises the stakes late in a song.', dip: ['i', 'bII', 'V7', 'i'], dipNote: 'The bII leans on V7: tense and cinematic.' },
  ],
};

export const TECHNIQUES: Genre[] = [
  {
    id: 'loop', name: 'Leave home, then come back',
    tip: 'Almost every good progression is this trip: home, away, tension, home. Start with four chords. If it feels flat, check that at least one chord pulls.',
    presets: [
      { numerals: ['I', 'IV', 'V', 'I'], mode: 'major', note: 'The whole trip, one chord each' },
      { numerals: ['I', 'vi', 'ii', 'V'], mode: 'major', note: 'Ends on tension, so it wants to loop' },
      { numerals: ['i', 'iv', 'V7', 'i'], mode: 'minor', note: 'The same trip in minor' },
    ],
  },
  {
    id: 'circle', name: 'Walk the circle',
    tip: 'Move one wedge back (counter-clockwise) each time. Every chord pulls to the next, so even a long chain sounds planned. Start further out for a longer walk.',
    presets: [
      { numerals: ['iii', 'vi', 'ii', 'V', 'I'], mode: 'major', note: 'Four steps home' },
      { numerals: ['I', 'IV', 'vii°', 'iii', 'vi', 'ii', 'V', 'I'], mode: 'major', note: 'All the way around the key' },
      { numerals: ['i', 'iv', 'VII', 'III', 'VI', 'ii°', 'V7', 'i'], mode: 'minor', note: 'The dramatic minor version' },
    ],
  },
  {
    id: 'tension', name: 'Add tension before a landing',
    tip: 'Any major or minor chord can be a landing. Put its V7 in front: that chord sits one wedge clockwise from the target. Use it once or twice, not before every chord.',
    presets: [
      { numerals: ['I', 'III7', 'vi', 'IV'], mode: 'major', note: 'III7 pulls to vi' },
      { numerals: ['I', 'VI7', 'ii', 'V7'], mode: 'major', note: 'VI7 pulls to ii, which leads to V7' },
      { numerals: ['I', 'I7', 'IV', 'iv'], mode: 'major', note: 'Turn home into a 7th and it pulls to IV' },
      { numerals: ['i', 'I7', 'iv', 'V7'], mode: 'minor', note: 'The same trick in minor' },
    ],
  },
  {
    id: 'delay', name: 'Hold the landing back',
    tip: 'Tension is only as good as the wait. Hang on a sus chord, or land somewhere the ear did not expect, then give the real home later.',
    presets: [
      { numerals: ['IV', 'V7sus4', 'V7', 'I'], mode: 'major', note: 'The sus chord delays the pull' },
      { numerals: ['I', 'IV', 'V', 'vi', 'IV', 'V', 'I'], mode: 'major', note: 'vi steals the first ending; I gets the second' },
      { numerals: ['i', 'iv', 'V7', 'VI', 'iv', 'V7', 'i'], mode: 'minor', note: 'VI steals it in minor' },
    ],
  },
  {
    id: 'homes', name: 'Choose the kind of home',
    tip: 'The last chord sets the mood you leave behind. Keep the lead-in the same and swap only the home to hear the difference.',
    presets: [
      { numerals: ['ii', 'V7', 'I'], mode: 'major', note: 'Plain: finished' },
      { numerals: ['ii', 'V7', 'Imaj7'], mode: 'major', note: 'Dreamy: finished, still glowing' },
      { numerals: ['ii', 'V7', 'I6/9'], mode: 'major', note: 'Warm: a jazz or soul ending' },
      { numerals: ['iv', 'V7', 'I'], mode: 'minor', note: 'Minor song, major last chord' },
    ],
  },
  {
    id: 'eight', name: 'Long: 8 chords, question and answer',
    tip: 'Play four chords and stop on tension: a question. Play them again and stop at home: the answer. Changing only the last chord or two keeps it easy to remember.',
    presets: [
      { numerals: ['I', 'vi', 'IV', 'V', 'I', 'vi', 'V7', 'I'], mode: 'major', note: 'First half ends on V, second on I' },
      { numerals: ['I', 'V', 'vi', 'iii', 'IV', 'I', 'IV', 'V'], mode: 'major', note: 'The bass steps down in pairs' },
      { numerals: ['i', 'VI', 'III', 'VII', 'i', 'VI', 'iv', 'V7'], mode: 'minor', note: 'The second half turns darker' },
    ],
  },
  {
    id: 'sixteen', name: 'Long: 16 chords, A A B A',
    tip: 'Say it, say it again, go somewhere else, say it once more. The B part should start on a chord A never starts on and end on V7. The last A lands home.',
    presets: [
      { numerals: ['I', 'vi', 'IV', 'V', 'I', 'vi', 'IV', 'V', 'vi', 'iii', 'IV', 'V7', 'I', 'vi', 'V7', 'I'], mode: 'major', note: 'B starts on vi' },
      { numerals: ['i', 'VII', 'VI', 'VII', 'i', 'VII', 'VI', 'VII', 'III', 'VII', 'iv', 'V7', 'i', 'VII', 'V7', 'i'], mode: 'minor', note: 'B starts on III, brighter' },
    ],
  },
];
