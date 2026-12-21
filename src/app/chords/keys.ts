import type { Lesson } from './lessons';

// Rough comfortable ranges (MIDI). Everyone differs; these are starting points to adjust.
export const VOICES = [
  { name: 'Bass', low: 40, high: 62 }, // E2-D4
  { name: 'Baritone', low: 43, high: 65 }, // G2-F4
  { name: 'Tenor', low: 48, high: 69 }, // C3-A4
  { name: 'Alto', low: 53, high: 74 }, // F3-D5
  { name: 'Mezzo', low: 57, high: 77 }, // A3-F5
  { name: 'Soprano', low: 60, high: 81 }, // C4-A5
];

export const KEY_LESSONS: Lesson[] = [
  { title: 'Why the key matters', text: ['The key sets where the melody sits in your voice. Too low and it sounds mumbled; too high and it strains. The same song in the right key sounds like a better song.'] },
  { title: 'Finding your range', text: ['Sing a comfortable "ah" down until it gets breathy: that is your low end. Then up until it strains or flips: your high end. Use the steps on this page to match those notes by ear; leave a note or two of room at each end.'] },
  { title: 'How the key finder works', text: ['Most melodies run from about the 5th below home up to home an octave higher. The finder lists keys where that span fits your range, the ones with the most room first.', 'If your melody goes higher or lower than that, move a key or two further.'] },
  { title: 'Transposing is just a new root', text: ['Chords written as numerals (I, IV, V, vi) fit every key. Move the home note and every chord moves with it, so the song keeps its shape. That is what the Chords page does when you change its key.'] },
  { title: 'Guitar-friendly keys', text: ['C, G, D, A and E (and Am, Em, Dm) use open chords that ring out and are easy to play. Keys like Eb, Ab and Bb need barre chords, which is where a capo helps.'] },
  { title: 'The capo', text: ['A capo raises every open string by one half step per fret. Capo 3 with G shapes sounds in Bb. Pick the key that suits the singer, then pick the capo that lets you play it with easy shapes.', 'Two guitars can play the same song in different capo positions for a fuller sound.'] },
  { title: 'Key changes', text: ['A final chorus up a half or whole step is the classic lift. Check the new key still fits the singer: the top note goes up too.'] },
];
