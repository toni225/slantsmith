import type { Lesson } from '../chords/lessons';

export interface FormPart { name: string; bars: number; energy: number } // energy 1-5
export interface SongForm { id: string; name: string; text: string; parts: FormPart[] }

export const FORMS: SongForm[] = [
  {
    id: 'vc', name: 'Verse-chorus',
    text: 'The modern default. Verses tell the story, the chorus says the point, the bridge gives one new angle before the last, biggest chorus.',
    parts: [
      { name: 'Intro', bars: 4, energy: 1 }, { name: 'Verse 1', bars: 8, energy: 2 }, { name: 'Chorus', bars: 8, energy: 4 },
      { name: 'Verse 2', bars: 8, energy: 2 }, { name: 'Chorus', bars: 8, energy: 4 }, { name: 'Bridge', bars: 8, energy: 3 },
      { name: 'Chorus', bars: 8, energy: 5 }, { name: 'Outro', bars: 4, energy: 1 },
    ],
  },
  {
    id: 'pre', name: 'With a pre-chorus',
    text: 'A short climb between verse and chorus. It lifts the energy so the chorus lands harder. Most current pop works this way.',
    parts: [
      { name: 'Verse 1', bars: 8, energy: 2 }, { name: 'Pre-chorus', bars: 4, energy: 3 }, { name: 'Chorus', bars: 8, energy: 4 },
      { name: 'Verse 2', bars: 8, energy: 2 }, { name: 'Pre-chorus', bars: 4, energy: 3 }, { name: 'Chorus', bars: 8, energy: 4 },
      { name: 'Bridge', bars: 8, energy: 3 }, { name: 'Chorus', bars: 8, energy: 5 },
    ],
  },
  {
    id: 'aaba', name: 'AABA',
    text: 'The classic 32-bar song: three verses with the title in the same spot (often the last line), and a contrasting bridge. Standards, ballads, some rock.',
    parts: [
      { name: 'Verse 1', bars: 8, energy: 2 }, { name: 'Verse 2', bars: 8, energy: 3 },
      { name: 'Bridge', bars: 8, energy: 4 }, { name: 'Verse 3', bars: 8, energy: 3 },
    ],
  },
  {
    id: 'folk', name: 'Verses and refrain',
    text: 'No chorus: each verse ends on the same line (the refrain). Storytelling folk and country. The refrain gains meaning each time it returns.',
    parts: [
      { name: 'Verse 1', bars: 16, energy: 2 }, { name: 'Verse 2', bars: 16, energy: 2 },
      { name: 'Verse 3', bars: 16, energy: 3 }, { name: 'Verse 4', bars: 16, energy: 2 },
    ],
  },
  {
    id: 'rap', name: 'Verses and hook',
    text: 'Long verses (16 bars) carry the bars and the story; a short, sung or chanted hook repeats between them. Hip-hop and trap.',
    parts: [
      { name: 'Intro', bars: 4, energy: 1 }, { name: 'Verse 1', bars: 16, energy: 3 }, { name: 'Hook', bars: 8, energy: 4 },
      { name: 'Verse 2', bars: 16, energy: 3 }, { name: 'Hook', bars: 8, energy: 4 }, { name: 'Verse 3', bars: 16, energy: 3 },
      { name: 'Hook', bars: 8, energy: 5 }, { name: 'Outro', bars: 4, energy: 1 },
    ],
  },
];

export const PARTS: [string, string][] = [
  ['Intro', 'Sets the mood and tempo, often with the hook played, not sung. Keep it short: listeners skip long intros.'],
  ['Verse', 'Moves the story forward with details. Same melody each time, new words.'],
  ['Pre-chorus', 'A few bars that build tension and point at the chorus.'],
  ['Chorus', 'The main idea and usually the title. Same words each time, the highest energy, the most repeatable melody.'],
  ['Hook', 'The bit people remember: a line, a riff or a sound. Often the chorus\u2019s first or last line.'],
  ['Bridge', 'Something new once, late in the song: a new chord, a new angle on the story, a quieter or bigger moment.'],
  ['Refrain', 'A line that ends every verse, in songs without a chorus.'],
  ['Outro', 'Lets the song go: repeat the hook and fade, or stop dead on the last chord.'],
];

export const RHYME_TYPES: [string, string, string][] = [
  ['Perfect', 'night / light', 'Same vowel and everything after it. Strong and final; use it where you want a line to land.'],
  ['Slant', 'home / alone, heart / dark', 'Close but not exact. Sounds natural and modern, and opens up far more words.'],
  ['Multi-syllable', 'broken / spoken, tell me / sell me', 'Two or more syllables rhyme. The backbone of rap; satisfying in any style.'],
  ['Internal', 'I ride the tide all night', 'Rhymes inside a line, not only at the end. Adds speed and flow.'],
  ['Identity', 'away / away', 'The same word. Weak unless it is a deliberate repeat, like a refrain.'],
];

export interface Scheme { letters: string[]; name: string; lines: string[]; text: string }
export const SCHEMES: Scheme[] = [
  {
    name: 'AABB, couplets', letters: ['A', 'A', 'B', 'B'],
    lines: ['I left the light on by the door', 'in case you need it anymore', 'the kettle\u2019s cold, the clock is slow', 'I keep the light on so you know'],
    text: 'Quick, punchy, settled. Good for choruses and simple, direct songs.',
  },
  {
    name: 'ABAB, alternating', letters: ['A', 'B', 'A', 'B'],
    lines: ['The streets are quiet after rain', 'your coat still hanging in the hall', 'I tell myself I\u2019m fine again', 'I almost mean it after all'],
    text: 'Keeps the listener waiting a line for each rhyme. Flowing, storytelling verses.',
  },
  {
    name: 'ABCB, one rhyme', letters: ['A', 'B', 'C', 'B'],
    lines: ['We drove until the map ran out', 'and the radio went grey', 'you said this road goes on forever', 'I hoped it went your way'],
    text: 'Only lines 2 and 4 rhyme. Loose and conversational, the most common verse scheme in folk and pop.',
  },
];

export const CRAFT_LESSONS: Lesson[] = [
  { title: 'Make the title the hook', text: ['Put the title in the chorus, in the first or last line, on the strongest melody note. If people can\u2019t tell what the song is called after one listen, move it.', 'Short titles work best: a phrase people already say, turned a little.'] },
  { title: 'Show, don\u2019t tell', text: ['"I\u2019m sad" tells. "Your mug is still on the dish rack" shows. Concrete details (objects, places, times, colours) let the listener feel it themselves.', 'A good rule: verses show, the chorus can tell, because by then the details have earned it.'] },
  { title: 'One idea per song', text: ['Say the whole song in one sentence before you write. Every line should serve that sentence; cut the ones that don\u2019t, however good they sound.'] },
  { title: 'Verse and chorus jobs', text: ['Verse 1: who, where, what happened. Verse 2: what happened next, or a new detail that changes the chorus\u2019s meaning. Chorus: how it feels, the same words every time.', 'If verse 2 could swap with verse 1, it isn\u2019t moving the story.'] },
  { title: 'Point of view and tense', text: ['Pick "I", "you" or "she/he/they" and stay there. Same with past or present. Switching without a reason confuses the listener.', 'Second person ("you") feels intimate, like a letter. Third person feels like a story told.'] },
  { title: 'Even line lengths', text: ['Lines that sit in the same place in each verse should have about the same number of syllables, so verse 2 fits verse 1\u2019s melody. The editor counts syllables beside each line.'] },
  { title: 'Cut filler words', text: ['"Just", "really", "so", "that" and "the" often pad a line to fit. Cut them and find a stronger word that fills the gap. The synonyms tab helps.'] },
  { title: 'Rewrite with rhyme, not for it', text: ['Write the line you mean first, then look for a rhyme. Choosing a word only because it rhymes is how lyrics go generic (fire/desire, heart/apart).', 'Slant rhymes give far more choices that still sound good.'] },
];

export const BEAT_LESSONS: Lesson[] = [
  { title: 'Syllables per bar', text: ['In 4/4 a bar holds about 4 to 8 sung syllables comfortably; rap goes to 16. Count a line, then check it against the bars it has to fill.'] },
  { title: 'Stress on the strong beats', text: ['Say the line out loud and hear which syllables you lean on. Those belong on beats 1 and 3 (or every beat in fast songs). The meter view in the editor marks the stressed ones.', '"To-MOR-row" sung as "TO-mor-ROW" sounds wrong at once.'] },
  { title: 'Fixing a line that won\u2019t fit', text: ['Reword so the stresses fall on the beat. Swap a word for a synonym with a different stress or syllable count. Or stretch one syllable over two notes (a melisma).', 'Don\u2019t force a weak word like "the" onto a big note.'] },
  { title: 'Pickups', text: ['A line can start just before beat 1 on a weak word: "and HOLD it TIGHT". The pickup leads into the downbeat and makes the line feel like it\u2019s moving.'] },
  { title: 'Leave room to breathe', text: ['A rest at the end of a line gives the singer air and the listener time to hear the line. Lines that run straight into each other tire both.'] },
  { title: 'Match the second verse', text: ['Verse 2 is sung to verse 1\u2019s melody, so match its syllable count and stress pattern line by line. Read them side by side.'] },
];

export const ARRANGE_LESSONS: Lesson[] = [
  { title: 'Build and release', text: ['A song should rise and fall, not stay at one level. Start smaller, grow into each chorus, pull back for verse 2, then go biggest at the last chorus.'] },
  { title: 'Add a layer each section', text: ['Bring something in at each new section: drums in verse 1, bass in the pre-chorus, a second guitar or harmony in the chorus. The listener feels the song grow without knowing why.'] },
  { title: 'Contrast sells the chorus', text: ['The chorus feels big only next to a smaller verse. Make verses sparser, lower or quieter rather than making the chorus louder and louder.'] },
  { title: 'The drop before the last chorus', text: ['Strip almost everything away for a bar or two (just voice, or just one instrument), then bring it all back. One of the oldest tricks, and it still works.'] },
  { title: 'Give each part its own space', text: ['Instruments clash when they play in the same range at the same time. Let the bass stay low, the guitar in the middle, keys or pads above, and keep the vocal\u2019s range clear. See Mix help\u2019s EQ guide.'] },
  { title: 'Endings', text: ['Fade out on a repeated hook, stop dead on the last chord with the band together, or end on one held note. Decide early; a weak ending undoes a good song.'] },
];
