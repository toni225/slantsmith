import type { Lesson } from './lessons';

// What each scale degree feels like over the home chord. Index = degree - 1.
export const DEGREE_FEEL: Record<'major' | 'minor', { tag: string; text: string }[]> = {
  major: [
    { tag: 'Home', text: 'The tonic. Rest, resolution, the end of the song.' },
    { tag: 'Leans', text: 'Wants to move to 1 or 3. Good for unfinished, questioning endings.' },
    { tag: 'Stable', text: 'The sweet note of the chord. Warm, settled, singable.' },
    { tag: 'Leans', text: 'Leans down to 3. Held over the home chord it sounds like a sigh waiting to land.' },
    { tag: 'Stable', text: 'Strong and open. A safe place to start or pause a phrase.' },
    { tag: 'Leans', text: 'Leans down to 5. Sweet and a little wistful.' },
    { tag: 'Pulls', text: 'The leading note: a half step below home, it pulls hard up to 8.' },
  ],
  minor: [
    { tag: 'Home', text: 'The tonic. Rest and resolution, in a darker colour.' },
    { tag: 'Leans', text: 'Wants to move to 1 or b3. Uneasy, searching.' },
    { tag: 'Stable', text: 'The minor third: the note that makes it sound sad or serious.' },
    { tag: 'Leans', text: 'Leans to b3 or 5. Tense, yearning.' },
    { tag: 'Stable', text: 'Strong and open, as in major. A safe place to pause.' },
    { tag: 'Leans', text: 'Leans down to 5, a half step away. The most aching note in minor.' },
    { tag: 'Leans', text: 'A soft step below home. Bluesy and relaxed, it does not pull like a major 7th.' },
  ],
};

export interface Tune {
  id: string;
  name: string;
  notes: string; // scale degrees, see engines/melody.ts
  minor?: string; // a different line for minor keys, when the degrees mean something else there
  chords?: number[]; // the key's chords under it, one per bar, as degrees (1 = home); default all home
  text: string;
}

export interface TuneGroup {
  id: string;
  title: string;
  intro: string;
  tunes: Tune[];
}

export const TUNE_GROUPS: TuneGroup[] = [
  {
    id: 'contour',
    title: 'Contour: the shape of a line',
    intro: 'Draw the melody as a line and you see its shape. The shape carries the emotion before any word does: rising builds, falling settles, an arch says something and comes home.',
    tunes: [
      { id: 'arch', name: 'Arch', notes: '1 2 3 5 6 - 5 3 | 2 - 1 - - - - -', text: 'Up to a peak, then home. The most natural shape for a phrase.' },
      { id: 'rise', name: 'Rising', notes: '1 - 2 - 3 - 4 - | 5 - 6 - 7 - 8 -', chords: [1, 5], text: 'Builds tension and energy. Great into a chorus.' },
      { id: 'fall', name: 'Falling', notes: '8 - 7 - 6 - 5 - | 4 - 3 - 2 - 1 -', chords: [1, 1], text: 'Settles and relaxes. Sounds like an ending or a sigh.' },
      { id: 'wave', name: 'Wave', notes: '3 4 5 4 3 2 1 2 | 3 4 5 4 3 - - -', text: 'Circles around a centre. Calm, conversational, good for verses.' },
    ],
  },
  {
    id: 'steps',
    title: 'Steps and leaps',
    intro: 'A step moves to the next note of the scale; a leap skips over some. Steps are easy to sing and sound smooth. Leaps grab attention. Most good melodies are mostly steps, with a leap at the moment that matters.',
    tunes: [
      { id: 'steps', name: 'Steps only', notes: '1 2 3 2 3 4 3 - | 2 3 2 1 2 - 1 -', text: 'Smooth and singable, but can feel plain if it never leaves.' },
      { id: 'leap-back', name: 'Leap, then step back', notes: '1 - 6 - 5 4 3 - | 2 - 3 - 1 - - -', text: 'The classic move: jump for emphasis, then fill the gap by stepping the other way.' },
      { id: 'jumpy', name: 'All leaps', notes: '1 - 6 - 2 - 7 - | 3 - 8 - 5 - - -', text: 'Hard to sing and hard to remember. Leaps lose their power when every note is one.' },
    ],
  },
  {
    id: 'motif',
    title: 'Motifs: one idea, developed',
    intro: 'A motif is a short idea, three to five notes. Memorable melodies say it, then say it again changed: repeated, moved, flipped or re-timed. The listener hears both the familiar and the new.',
    tunes: [
      { id: 'repeat', name: 'Repeat', notes: '1 2 3 - 1 2 3 - | 1 2 3 - 5 - - -', text: 'Say it twice so it sticks, then change the end.' },
      { id: 'sequence', name: 'Sequence', notes: '1 2 3 - 2 3 4 - | 3 4 5 - 8 - - -', text: 'The same shape, starting one step higher each time. Climbs without new material.' },
      { id: 'invert', name: 'Inversion', notes: '1 2 3 - 5 4 3 - | 1 2 3 - 3 2 1 -', text: 'Flip it: up becomes down. Same rhythm, mirror shape, so it still belongs.' },
      { id: 'rhythm', name: 'New rhythm', notes: '1 - 2 - 3 - - - | 1 2 3 3 3 - - -', text: 'Same notes, new timing. Changes the energy without changing the tune.' },
    ],
  },
  {
    id: 'phrases',
    title: 'Phrases: question and answer',
    intro: 'Melodies breathe in phrases, usually two or four bars. Pair them: the first ends on an unstable note (2, 5 or 7) and asks a question; the second starts the same and ends on 1 to answer it.',
    tunes: [
      { id: 'qa', name: 'Question, then answer', notes: '3 3 4 5 - 4 3 2 | - - . . . . . . | 3 3 4 5 - 4 3 1 | - - . . . . . .', chords: [1, 5, 1, 1], text: 'Same start, different end. The first stops on 2 over V and leaves you waiting; the second lands on 1.' },
      { id: 'breath', name: 'Leave space', notes: '5 5 6 5 - . . . | 3 3 4 3 - . . . | 2 2 3 2 - . . . | 3 2 1 - - - - -', chords: [1, 4, 5, 1], text: 'Rests between phrases give the singer air and the listener time to take it in.' },
    ],
  },
  {
    id: 'tones',
    title: 'Chord tones and passing notes',
    intro: 'Notes in the chord playing under the melody sound settled; other scale notes add colour and motion. Put chord tones on strong beats and long notes, and let the others pass between them.',
    tunes: [
      { id: 'chord-tones', name: 'Chord tones only', notes: '1 - 3 - 5 - 3 - | 8 - 5 - 1 - - -', text: 'Always fits, but sounds like an exercise on its own.' },
      { id: 'passing', name: 'Passing notes', notes: '1 - 2 - 3 - - - | 3 - 4 - 5 - - -', text: '2 and 4 are not in the chord; they pass by step between notes that are, on weak beats.' },
      { id: 'neighbour', name: 'Neighbour notes', notes: '3 - 4 - 3 - - - | 5 - 6 - 5 - - -', text: 'Step away and straight back. A small decoration that keeps a held idea moving.' },
      { id: 'suspension', name: 'Suspension', notes: '4 - - - 3 - - - | 2 - - - 1 - - -', chords: [1, 1], text: 'A non-chord note held on the strong beat, then resolved down a step. Built-in longing.' },
    ],
  },
  {
    id: 'pentatonic',
    title: 'The five-note scale',
    intro: 'Drop the two leaning notes and you get the pentatonic scale: five notes with no clashes, which is why so many folk tunes, hooks and solos use it. Hard to write a wrong note with it.',
    tunes: [
      { id: 'penta', name: 'Pentatonic line', notes: '1 2 3 5 6 8 6 5 | 3 2 1 - - - - -', minor: '1 3 4 5 7 8 7 5 | 4 3 1 - - - - -', text: 'Major: 1 2 3 5 6. Minor: 1 b3 4 5 b7. Every note works over the home chord.' },
    ],
  },
  {
    id: 'hooks',
    title: 'Hooks',
    intro: 'A hook is the part people sing back: short, repeated, often on the title. It usually sits a little higher than the verse, uses a simple rhythm and repeats three or four times, changing only at the end.',
    tunes: [
      { id: 'hook', name: 'Short and repeated', notes: '5 5 3 - 5 5 3 - | 5 5 6 5 3 - - - | 5 5 3 - 5 5 3 - | 2 - 2 3 1 - - -', chords: [1, 4, 1, 5], text: 'Three times the same, the fourth time changed to land. Simple enough to hum after one listen.' },
      { id: 'lift', name: 'Lift for the chorus', notes: '3 - 3 - 2 - 1 - | 5 - 5 - 6 - 5 -', chords: [1, 1], text: 'The same rhythm a few notes higher. Even a third up makes a chorus feel like it opened.' },
    ],
  },
];

export const MELODY_LESSONS: Lesson[] = [
  {
    title: 'Range and the voice',
    text: [
      'Most untrained singers are comfortable across about an octave and a half. Keep verses in the lower, speaking part of that range and save the top notes for the chorus or the last time through.',
      'If a melody is too high or low, change the key, not the tune. Sing it, find the note that strains, and move the whole song down or up a step or two.',
    ],
  },
  {
    title: 'Melodic rhythm',
    text: [
      'A melody\u2019s rhythm is half of what people remember. Busy, short notes sound chatty and urgent; long held notes sound open and emotional.',
      'Contrast them: a wordy verse against a chorus of fewer, longer notes is one of the oldest ways to make a chorus land.',
    ],
  },
  {
    title: 'Words and melody (prosody)',
    text: [
      'Stressed syllables belong on strong beats and higher or longer notes. "To-NIGHT" sung as "TO-night" sounds wrong at once.',
      'Let the melody follow the meaning: rise on hope, fall on loss, hold the most important word. The lyric editor\u2019s meter view shows where your stresses fall.',
    ],
  },
  {
    title: 'Over a chord change',
    text: [
      'When the chord changes, check the melody note on the change. A chord tone sounds like it belongs; a note a half step from a chord tone clashes.',
      'A note common to both chords can stay put while the harmony moves under it, which is a lovely effect: hold 1 over I, then IV, then vi.',
    ],
  },
  {
    title: 'Writing one, step by step',
    text: [
      'Loop your chords and sing nonsense syllables over them until a short idea sticks. Record everything; the first take is often the one.',
      'Keep the best two-bar idea. Repeat it, then answer it (question and answer), then build the chorus higher and simpler. Fit the words last, moving notes so the stresses land on the beat.',
    ],
  },
  {
    title: 'Why some melodies stick',
    text: [
      'Repetition with a small surprise. The ear likes to predict and be right, then be gently fooled once.',
      'One clear peak. Put the highest note of the song in one place, usually the chorus, and do not waste it elsewhere.',
    ],
  },
];
