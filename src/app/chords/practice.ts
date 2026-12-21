import type { Lesson } from './lessons';
import type { Quiz } from '../../engines/ear';

export const QUIZZES: { id: Quiz; name: string; ask: string; tip: string }[] = [
  { id: 'quality', name: 'Major or minor', ask: 'Is this chord major or minor?', tip: 'Major sounds bright and settled; minor sounds darker, sadder or more serious. Listen to the middle note: it is the one that changes.' },
  { id: 'interval', name: 'Intervals', ask: 'How far apart are the two notes?', tip: 'Tie each interval to a song you know that starts with it, and sing the start in your head. The octave sounds like the same note twice; the 5th is hollow and strong.' },
  { id: 'function', name: 'Chords in a key', ask: 'After the home chord, which chord plays?', tip: 'I sounds like home again. IV feels like moving away, lifted. V feels like it wants to go home. vi is the sad cousin of home.' },
];

export const PRACTICE_LESSONS: Lesson[] = [
  { title: 'Ten minutes a day', text: ['Little and often beats a long session once a week. Ten minutes a day for a month changes your hands and ears more than a whole weekend does.'] },
  { title: 'A daily routine', text: ['2 minutes: one quiz on this page. 3 minutes: chord changes between two shapes you find hard, slowly. 3 minutes: one strum pattern over your progression. 2 minutes: write two lines, any lines.'] },
  { title: 'Slow is fast', text: ['Practise at the speed you can play without mistakes, even if that is very slow. Speed up by 5 BPM only after four clean times in a row. Mistakes you repeat become habits.'] },
  { title: 'Learn songs you love', text: ['Learn one song you like a week, all the way through. You pick up chords, strums and how songs are built, and you have something to play for people.'] },
  { title: 'Write every day, finish every week', text: ['Write a little daily without judging it. Once a week, finish one thing, however small: a verse and chorus, a full short song. Finishing is a skill on its own.'] },
  { title: 'Record yourself', text: ['A phone recording tells you more than any teacher about timing, pitch and how your words land. Listen back the next day with fresh ears.'] },
];

export const EAR_LESSONS: Lesson[] = [
  { title: 'Why train your ear', text: ['A trained ear lets you hear a chord change and find it on your instrument, catch the note you meant to sing, and copy ideas from records. It is the skill behind playing by ear and writing faster.'] },
  { title: 'Sing what you hear', text: ['Before answering, hum the notes back. Singing makes you listen to each note instead of the overall sound, and builds the link between your ear and your voice.'] },
  { title: 'Learn intervals from songs', text: ['Pick a song you know for each interval, starting with its first two notes. A rising 4th, 5th and octave are easy anchors; most people already know one each.'] },
  { title: 'Hear chords by their job', text: ['Instead of naming notes, listen for what a chord does: home (I), lift away (IV), tension toward home (V), sad home (vi). Most pop songs use only those four.'] },
  { title: 'Work out a song by ear', text: ['Find the home note first: the one the chorus ends on. Then find the bass notes, one at a time. The chords usually follow the bass.'] },
];
