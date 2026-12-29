// The Learn page's lessons: beginner to expert, one idea each. Examples are written at guitar pitch
// (C3 = A string, fret 3) and moved to fit the other instruments; test/learn.test.ts checks they all do.

export type Level = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export const LEVELS: { name: Level; about: string }[] = [
  { name: 'Beginner', about: 'Notes, beats, chords, and your first progressions.' },
  { name: 'Intermediate', about: 'Why chords move, and how to find your way in any key.' },
  { name: 'Advanced', about: 'Colour: inversions, borrowed chords, modes, melody.' },
  { name: 'Expert', about: 'Substitutions, key changes, altered sounds, odd rhythm.' },
];

// notes: steps in parseNotes() form. chords: symbols, one a step. len: seconds a step. root: the note drawn filled.
export interface Sound { notes?: string; chords?: string; len?: number; root?: string }
export interface LessonExample extends Sound { name: string; say: string }
// One right answer (options[0]; the page shuffles them), or notes to find on the instrument.
export interface Task extends Sound { ask: string; options?: string[]; tap?: string; why: string }
export interface LearnLesson {
  id: string; level: Level; title: string; idea: string; text: string[];
  examples: LessonExample[];
  guitar: string; piano: string; bass: string; // the idea on each instrument
  tasks: Task[];
}

export const LEARN_LESSONS: LearnLesson[] = [
  // ---------- Beginner ----------
  {
    id: 'notes', level: 'Beginner', title: 'The 12 notes',
    idea: 'All the music you know is made from 12 notes that repeat, higher and lower.',
    text: [
      'Seven notes have plain letter names: A B C D E F G. After G you start again at A. Five more sit in the gaps. They are named from a neighbour: a sharp (#) is one step up, a flat (b) is one step down. So F# and Gb are the same sound with two names.',
      'Go up 12 notes and you reach the same letter again. That distance is an octave. The two notes sound so alike that we give them the same name.',
    ],
    examples: [
      { name: 'Seven letters', notes: 'C3 D3 E3 F3 G3 A3 B3 C4', len: 0.45, say: 'The plain letter notes, C up to the next C.' },
      { name: 'All 12', notes: 'C3 C#3 D3 D#3 E3 F3 F#3 G3 G#3 A3 A#3 B3 C4', len: 0.35, say: 'Every note there is, one at a time.' },
      { name: 'Octave', notes: 'C3 C4 C3+C4', len: 0.8, say: 'Low C, high C, then both. They blend into one.' },
    ],
    guitar: 'Each fret is one note higher. Open strings, thick to thin, are E A D G B E. Learn those first; every other note is counted up from them.',
    piano: 'White keys are the seven letters, black keys the five in between. C is always the white key just left of the two black keys.',
    bass: 'Each fret is one note higher. The open strings, thick to thin, are E A D G, the same names as a guitar’s four thickest strings.',
    tasks: [
      { ask: 'Which letter comes after G?', options: ['A', 'H', 'F'], why: 'The letters stop at G and start again at A.' },
      { ask: 'Find a C. Tap it.', tap: 'C', why: 'Every C, high or low, has the same name.' },
      { ask: 'Find F#. It sits just above F.', tap: 'F#', why: 'F# and Gb are one note with two names.' },
    ],
  },
  {
    id: 'steps', level: 'Beginner', title: 'Half steps and whole steps',
    idea: 'We measure the distance between notes in half steps. Two of them make a whole step.',
    text: [
      'A half step is the smallest move: one note to its very next neighbour. A whole step skips one note.',
      'Most plain letters are a whole step apart, with a sharp in between. Two pairs are not: B to C and E to F are only a half step. Nothing sits between them. Learn those two pairs and you can work out every other note.',
    ],
    examples: [
      { name: 'Half step', notes: 'E3 F3 E3 F3', len: 0.6, say: 'E to F: neighbours. It sounds tight and close.' },
      { name: 'Whole step', notes: 'G3 A3 G3 A3', len: 0.6, say: 'G to A, skipping G#. It sounds more open.' },
      { name: 'The two close pairs', notes: 'B2 C3 E3 F3', len: 0.7, say: 'B–C and E–F have nothing between them.' },
    ],
    guitar: 'One fret is a half step, two frets a whole step. That is all there is to it.',
    piano: 'A half step is the very next key, black or white. E–F and B–C are the white keys with no black key between.',
    bass: 'One fret is a half step, two frets a whole step, on every string.',
    tasks: [
      { ask: 'Tap the note one half step above E.', tap: 'F', why: 'E and F are neighbours.' },
      { ask: 'Tap the note one whole step above E.', tap: 'F#', why: 'E to F is a half step, F to F# another. Two halves make a whole.' },
      { ask: 'How many half steps from C up to E?', options: ['4', '2', '3', '5'], why: 'C#, D, D#, E: four.' },
    ],
  },
  {
    id: 'beat', level: 'Beginner', title: 'Beat, bar and tempo',
    idea: 'The beat is what your foot taps. Beats are grouped into bars, and beat 1 feels strongest.',
    text: [
      'Most songs count "1 2 3 4" and start over. Each group of four is a bar (or measure). That is 4/4 time. A waltz counts "1 2 3": 3/4 time.',
      'Tempo is how fast the beats go, in beats per minute (BPM). At 60 BPM each beat lasts one second. Split a beat in two and you get eighth notes, counted "1 and 2 and". The "ands" are the off-beats.',
    ],
    examples: [
      { name: 'Four beats a bar', notes: 'C3 G3 G3 G3 C3 G3 G3 G3', len: 0.5, say: 'The low note is beat 1. Count along: 1 2 3 4.' },
      { name: 'Three beats a bar', notes: 'C3 G3 G3 C3 G3 G3 C3 G3 G3', len: 0.5, say: 'A waltz: 1 2 3, 1 2 3.' },
      { name: 'Off-beats', notes: 'C3 - - G3 C3 - - G3', len: 0.3, say: 'The high note lands on an "and", between the beats.' },
    ],
    guitar: 'Down-strums go on the beat, up-strums on the "and". Keep your hand swinging even when you miss the strings, and your timing stays steady.',
    piano: 'Left hand on beat 1, right hand on the other beats. Tap your foot on every beat before you play a note.',
    bass: 'Beat 1 is your most important note. Put the chord’s root there, in time, and the band has something to stand on.',
    tasks: [
      { ask: 'Listen. How many beats are in each bar?', options: ['Three', 'Four'], notes: 'C3 G3 G3 C3 G3 G3 C3 G3 G3', len: 0.5, why: 'Low, high, high: 1 2 3. That is 3/4.' },
      { ask: 'At 120 BPM, how long is one beat?', options: ['Half a second', 'One second', 'Two seconds'], why: '120 beats fit in 60 seconds, so each takes half a second.' },
    ],
  },
  {
    id: 'major-scale', level: 'Beginner', title: 'The major scale',
    idea: 'Pick 7 of the 12 notes with one fixed pattern of steps and you get a major key.',
    text: [
      'The pattern is whole, whole, half, whole, whole, whole, half: W W H W W W H. Start on any note, follow it, and you hear "do re mi fa so la ti do".',
      'Start on C and you use only plain letters. Start on G and the pattern needs one sharp, F#. The note you start on is the key note, or home. We number the notes 1 to 7, so 1 is home.',
    ],
    examples: [
      { name: 'C major', notes: 'C3 D3 E3 F3 G3 A3 B3 C4', len: 0.45, say: 'W W H W W W H, starting on C.' },
      { name: 'G major', notes: 'G2 A2 B2 C3 D3 E3 F#3 G3', len: 0.45, say: 'The same pattern from G. Note 7 is F#.' },
      { name: 'G with a wrong note', notes: 'G2 A2 B2 C3 D3 E3 F3 G3', len: 0.45, say: 'F instead of F#. The end no longer pulls you home.' },
    ],
    guitar: 'On one string the pattern is frets 2 2 1 2 2 2 1. Try it from the open G string: 0 2 4 5 7 9 11 12.',
    piano: 'C major is all white keys. Every other major key swaps in black keys to keep the same pattern.',
    bass: 'Start on the A string, fret 3 (C) and you can play the whole C scale in one hand position, over three strings.',
    tasks: [
      { ask: 'Which step pattern makes a major scale?', options: ['W W H W W W H', 'W H W W H W W', 'W W W H W W H'], why: 'The half steps fall after notes 3 and 7.' },
      { ask: 'G major has one sharp note. Tap it.', tap: 'F#', why: 'Note 7 must be a half step below home, so F becomes F#.' },
      { ask: 'Which note is number 5 in C major?', options: ['G', 'F', 'A', 'E'], why: 'C D E F G: count from 1.' },
    ],
  },
  {
    id: 'triads', level: 'Beginner', title: 'Major and minor chords',
    idea: 'A chord is notes played together. The basic one has three: 1, 3 and 5.',
    text: [
      'Take a note (the root), skip one letter, take the next, skip one, take the next. From C: C, E, G. That is a C chord. Three-note chords like this are called triads.',
      'The middle note sets the mood. If it is 4 half steps above the root the chord is major: bright. If it is 3, the chord is minor: darker. One half step is the whole difference.',
    ],
    examples: [
      { name: 'Build C', notes: 'C3 E3 G3 C3+E3+G3', len: 0.7, say: 'Root, third, fifth, then all together.' },
      { name: 'E, then Em', chords: 'E Em', len: 1.4, say: 'Only G# drops to G. Hear the light go out.' },
      { name: 'A, then Am', chords: 'A Am', len: 1.4, say: 'C# drops to C. Same change, same feeling.' },
    ],
    guitar: 'Play E, then lift your first finger: now it is Em. You just lowered the third by one fret. A guitar chord repeats notes, but it still has only three different ones.',
    piano: 'Play C, E, G with fingers 1, 3, 5. Slide the middle finger down to Eb and you have C minor.',
    bass: 'You usually play one note of the chord at a time. The root says which chord it is; the third says major or minor.',
    tasks: [
      { ask: 'Listen. Major or minor?', options: ['Minor', 'Major'], chords: 'Am', len: 1.6, why: 'It was Am. The third is only 3 half steps up.' },
      { ask: 'Tap the three notes of a C chord.', tap: 'C E G', why: 'C (1), E (3), G (5).' },
      { ask: 'What turns a major chord into a minor one?', options: ['Lower the third a half step', 'Lower the root a half step', 'Raise the fifth a half step'], why: 'Root and fifth stay. Only the third moves.' },
    ],
  },
  {
    id: 'key-chords', level: 'Beginner', title: 'The chords in a key',
    idea: 'Build a chord on each note of the scale and you get seven chords that belong together.',
    text: [
      'Use only the notes of the key and the chords choose their own mood. In every major key the order is the same: 1 major, 2 minor, 3 minor, 4 major, 5 major, 6 minor, 7 diminished.',
      'People write them as numbers so the idea works in any key. Big numerals are major (I IV V), small ones minor (ii iii vi). A small circle (vii°) means diminished, a tense chord you can skip for now.',
    ],
    examples: [
      { name: 'Chords of G', chords: 'G Am Bm C D Em F#dim G', len: 0.9, say: 'I ii iii IV V vi vii° and home again.' },
      { name: 'Chords of C', chords: 'C Dm Em F G Am Bdim C', len: 0.9, say: 'The same order of major and minor, from C.' },
      { name: 'Just the big three', chords: 'G C D G', len: 1, say: 'I, IV and V in G. Thousands of songs use only these.' },
    ],
    guitar: 'G is the friendliest key to start in: G, C, D, Em and Am are all open chords. Only Bm needs a barre.',
    piano: 'In C, put your hand on C–E–G and slide it up one white key at a time. You have just played all seven chords.',
    bass: 'Play the scale and you have played the root of every chord in the key. That is most of the job done.',
    tasks: [
      { ask: 'What is the IV chord in G?', options: ['C', 'D', 'Em', 'Am'], why: 'G A B C: the fourth note is C, and IV is major.' },
      { ask: 'Which of these is minor in the key of C?', options: ['Em', 'G', 'F'], why: 'iii is always minor in a major key.' },
      { ask: 'Tap the notes of D, the V chord in G.', tap: 'D F# A', why: 'D F# A. The F# comes from the key of G.' },
    ],
  },
  {
    id: 'progressions', level: 'Beginner', title: 'Your first progressions',
    idea: 'A few chords in a loop make a song. The order decides how it feels.',
    text: [
      'I is home. IV steps away. V wants to go back. vi is home’s sad cousin. With just those four you can play a huge part of pop, folk and rock.',
      'Try the same chords in a new order: starting on vi instead of I makes the loop moodier. Ending on V leaves a question; ending on I answers it.',
    ],
    examples: [
      { name: 'I V vi IV', chords: 'G D Em C', len: 1.1, say: 'The pop loop. Big, hopeful, never quite finished.' },
      { name: 'vi IV I V', chords: 'Em C G D', len: 1.1, say: 'The same four chords, started on the minor one.' },
      { name: 'I IV V I', chords: 'G C D G', len: 1.1, say: 'Leave home, build up, come home.' },
    ],
    guitar: 'From G to Em, and from Em to C, keep any finger that does not need to move. Fewer moves, cleaner changes.',
    piano: 'Play roots in the left hand and the triad in the right. Move to the nearest shape, not the same shape far away.',
    bass: 'Play the root on beat 1 of each chord. Once that is solid, add the fifth on beat 3.',
    tasks: [
      { ask: 'Listen to the last chord. Does it feel finished?', options: ['No, it is left hanging', 'Yes, it is home'], chords: 'G C D', len: 1.2, why: 'It stops on V (D), which wants to go back to I.' },
      { ask: 'Which is I V vi IV in the key of C?', options: ['C G Am F', 'C F G Am', 'C Am F G'], why: '1 is C, 5 is G, 6 is Am, 4 is F.' },
    ],
  },

  // ---------- Intermediate ----------
  {
    id: 'intervals', level: 'Intermediate', title: 'Intervals',
    idea: 'An interval is the distance between two notes. Each one has its own sound.',
    text: [
      'Count letters for the number: C to G is C D E F G, a fifth. Count half steps for the exact kind: a major third is 4, a minor third 3, a perfect fifth 7, an octave 12.',
      'Thirds sound sweet, fourths and fifths strong and open, seconds and sevenths tense. The tritone (6 half steps) is the restless one. Chords and melodies are just intervals added up, so this is the skill everything else leans on.',
    ],
    examples: [
      { name: 'Major third', notes: 'C3 E3 C3+E3', len: 0.8, say: '4 half steps. Bright and sweet.' },
      { name: 'Perfect fifth', notes: 'C3 G3 C3+G3', len: 0.8, say: '7 half steps. Strong and hollow: a power chord.' },
      { name: 'Tritone', notes: 'C3 F#3 C3+F#3', len: 0.8, say: '6 half steps. It wants to move somewhere.' },
    ],
    guitar: 'From a root on the E or A string: the fifth is one string up, two frets higher. The major third is one string up, one fret lower. These shapes work anywhere on those strings.',
    piano: 'A fifth is five white keys counting both ends (all but B–F are perfect). Thirds are every other white key.',
    bass: 'Fifth: next string, two frets up. Octave: two strings over, two frets up. The shapes never change, because every string is tuned the same distance apart.',
    tasks: [
      { ask: 'Listen. Which interval is this?', options: ['Perfect fifth', 'Major third', 'Tritone'], notes: 'C3 G3 C3+G3', len: 0.8, why: 'Strong and hollow, 7 half steps.' },
      { ask: 'Tap the perfect fifth above A.', tap: 'E', why: 'A B C D E, and 7 half steps.' },
      { ask: 'How many half steps in a minor third?', options: ['3', '4', '2'], why: 'One less than the major third.' },
    ],
  },
  {
    id: 'minor-keys', level: 'Intermediate', title: 'Minor keys and relatives',
    idea: 'Every major key has a minor twin with the same notes and a different home.',
    text: [
      'Play the notes of C major but start and end on A: that is A minor. Same seven notes, but home has moved, so it sounds sadder. A minor is the relative minor of C.',
      'To find it, go to note 6 of the major key, or count 3 half steps down from home. The step pattern is W H W W H W W. The chords are the same seven too, just counted from the new home: i is Am, VI is F, VII is G.',
    ],
    examples: [
      { name: 'A minor scale', notes: 'A2 B2 C3 D3 E3 F3 G3 A3', len: 0.45, say: 'No sharps, no flats, but home is A.' },
      { name: 'Home is C', chords: 'C F G C', len: 1.1, say: 'These notes, with C as home.' },
      { name: 'Home is Am', chords: 'Am F G Am', len: 1.1, say: 'Almost the same chords, now resting on Am.' },
    ],
    guitar: 'Every open major chord has its relative close by: G and Em, C and Am, D and Bm. Swapping one for the other is an easy way to darken a line.',
    piano: 'All white keys from A to A is A minor. The relative minor’s home is always three keys (black and white) below the major’s.',
    bass: 'If the song is in C and the band leans on Am, play A on beat 1. Your note tells the listener where home is.',
    tasks: [
      { ask: 'What is the relative minor of G major?', options: ['Em', 'Am', 'Bm', 'Gm'], why: 'Note 6 of G is E.' },
      { ask: 'Tap the three notes of Am.', tap: 'A C E', why: 'A C E. C is the minor third.' },
      { ask: 'What do C major and A minor share?', options: ['All seven notes', 'The same home note', 'Nothing'], why: 'Same notes, different home.' },
    ],
  },
  {
    id: 'transposing', level: 'Intermediate', title: 'Changing key and the capo',
    idea: 'Think in numbers and you can move any song to any key.',
    text: [
      'Turn the chords into numbers, then turn the numbers into chords in the new key. G D Em C is I V vi IV. In D that is D A Bm G. Every chord moved by the same distance, so the song is the same, just higher.',
      'You change key mostly for the singer. If the top note is too high, move the song down a step or two and try again.',
    ],
    examples: [
      { name: 'In G', chords: 'G D Em C', len: 1, say: 'I V vi IV, home on G.' },
      { name: 'In D', chords: 'D A Bm G', len: 1, say: 'The same numbers, home on D.' },
      { name: 'In A', chords: 'A E F#m D', len: 1, say: 'One whole step above G: what capo 2 gives you.' },
    ],
    guitar: 'A capo does the maths for you. Each fret raises every chord a half step, so G shapes with capo 2 sound in A. Your fingers keep the easy shapes; only the sound changes.',
    piano: 'There is no capo, so numbers matter even more. Practise I IV V in C, G, D and F until your hands find them without thinking.',
    bass: 'Your shapes already move. Slide the whole pattern up two frets and G becomes A. Avoid open strings if you may need to change key.',
    tasks: [
      { ask: 'Capo on fret 2, playing G shapes. What key do people hear?', options: ['A', 'G', 'F', 'B'], why: 'Two half steps above G is A.' },
      { ask: 'What are I IV V in D?', options: ['D G A', 'D F G', 'D A B'], why: 'D (1), G (4), A (5).' },
      { ask: 'A song is C F G. Move it to G.', options: ['G C D', 'G A B', 'G D E'], why: 'I IV V in G.' },
    ],
  },
  {
    id: 'pentatonic', level: 'Intermediate', title: 'The pentatonic scale',
    idea: 'Drop the two risky notes from a scale and five are left that almost always sound good.',
    text: [
      'Major pentatonic is notes 1 2 3 5 6. It leaves out 4 and 7, the two notes that make half steps and can clash with a chord. That is why it is so safe for melodies and solos.',
      'Minor pentatonic is the same five notes started on 6: 1 b3 4 5 b7. Slip in the b5 between 4 and 5 (the blue note) and you have the blues scale. Pass through that one; do not sit on it.',
    ],
    examples: [
      { name: 'A minor pentatonic', notes: 'A2 C3 D3 E3 G3 A3', len: 0.45, say: 'A C D E G. The sound of rock and blues.' },
      { name: 'C major pentatonic', notes: 'C3 D3 E3 G3 A3 C4', len: 0.45, say: 'The very same notes from C. Folk, country, pop.' },
      { name: 'Add the blue note', notes: 'A2 C3 D3 Eb3 E3 G3 A3', len: 0.4, say: 'Eb slides up into E.' },
    ],
    guitar: 'The famous box: for A minor, put your first finger at fret 5 and play frets 5–8, 5–7, 5–7, 5–7, 5–8, 5–8. In open position it is mostly open strings, which suits an acoustic.',
    piano: 'The five black keys are a pentatonic scale. Play only those over a drone and you cannot hit a wrong note.',
    bass: 'Two notes a string, one hand position. Fills made from root, b3, 4, 5 and b7 fit under almost any rock or soul groove.',
    tasks: [
      { ask: 'Which notes does major pentatonic leave out?', options: ['4 and 7', '1 and 5', '3 and 6'], why: 'Those are the notes that make half steps.' },
      { ask: 'Tap all five notes of A minor pentatonic.', tap: 'A C D E G', why: 'A C D E G, the same notes as C major pentatonic.' },
    ],
  },
  {
    id: 'tension', level: 'Intermediate', title: 'Tension, release and cadences',
    idea: 'Chords have jobs: rest, move away, or pull back home. A cadence is how a line ends.',
    text: [
      'I, iii and vi feel at rest. ii and IV move away. V and vii° pull home, because they hold note 7, which sits a half step below home and leans into it.',
      'How you end a phrase works like punctuation. V to I is a full stop. IV to I is a soft "amen". Stopping on V is a question mark. V to vi is a surprise: you expected home and got its sad cousin.',
    ],
    examples: [
      { name: 'Full stop', chords: 'G C D G', len: 1.1, say: 'V to I. Finished.' },
      { name: 'Amen', chords: 'G C G', len: 1.2, say: 'IV to I. Gentle.' },
      { name: 'Question', chords: 'G Em C D', len: 1.1, say: 'Stops on V. A good end for a verse before the chorus.' },
      { name: 'Surprise', chords: 'G C D Em', len: 1.1, say: 'V to vi. A sad turn.' },
    ],
    guitar: 'Listen to the top strings from D to G: F# on the high E climbs one fret to G. That small move is what makes it feel like coming home.',
    piano: 'From G to C, move B up to C and keep G where it is. One finger does the resolving.',
    bass: 'Walk into home from the 5 or from a half step below. The listener feels the landing before they hear it.',
    tasks: [
      { ask: 'Listen to the ending. Which is it?', options: ['Amen (IV to I)', 'Full stop (V to I)', 'Question (stops on V)'], chords: 'G C G', len: 1.2, why: 'C to G is IV to I.' },
      { ask: 'You want the verse to lead into the chorus. End it on…', options: ['V', 'I', 'vi'], why: 'V is a question the chorus can answer.' },
      { ask: 'In G, tap the note that pulls up to home.', tap: 'F#', why: 'F# is note 7, a half step below G.' },
    ],
  },
  {
    id: 'circle', level: 'Intermediate', title: 'The circle of fifths',
    idea: 'Go up a fifth again and again and you visit all 12 keys in order of how closely they are related.',
    text: [
      'Up in fifths: C G D A E B F#… Each step adds one sharp. The other way, C F Bb Eb Ab…, each step adds one flat. Neighbours share six of their seven notes, so they sound close. Keys on opposite sides sound far apart.',
      'It is also a chord map. For any key, its IV is one step to the left and its V one step to the right. And chords love to fall in fifths: E A D G C pulls forward at every change.',
    ],
    examples: [
      { name: 'Up in fifths', chords: 'C G D A E', len: 0.9, say: 'Each one adds a sharp. Brighter and brighter.' },
      { name: 'Falling home', chords: 'E A D G C', len: 0.9, say: 'The other direction. Each chord leans into the next.' },
      { name: 'With minors', chords: 'Em Am Dm G C', len: 0.9, say: 'The same fall inside one key: iii vi ii V I.' },
    ],
    guitar: 'The open strings E A D G are the circle, a fourth apart. The easy guitar keys sit together on it: C G D A E.',
    piano: 'Each new sharp key adds one black key: F#, then C#, G#, D#, A#. The order never changes.',
    bass: 'Straight across to the next higher string is one step round the circle. Falling fifths are the easiest bass line there is.',
    tasks: [
      { ask: 'Which keys sit next to G on the circle?', options: ['C and D', 'F and A', 'E and B'], why: 'They are its IV and V.' },
      { ask: 'How many sharps are in D major?', options: ['2', '1', '3'], why: 'C has 0, G has 1, D has 2: F# and C#.' },
      { ask: 'Tap the note a fifth above D.', tap: 'A', why: 'C G D A: the next one along.' },
    ],
  },
  {
    id: 'sevenths', level: 'Intermediate', title: 'Seventh chords',
    idea: 'Stack one more third on a triad and the chord gets a richer, more restless voice.',
    text: [
      'There are three you need. Major 7 (1 3 5 7) is dreamy. Minor 7 (1 b3 5 b7) is smooth. Dominant 7 (1 3 5 b7), written just "7", is the one with pull, because its 3 and b7 make a tritone.',
      'Inside a key they choose themselves: I and IV become maj7, ii iii vi become m7, and only V becomes a plain 7. That is why G7 points so clearly at C. Blues ignores the rule and makes all three chords dominant.',
    ],
    examples: [
      { name: 'Three colours', chords: 'Cmaj7 C7 Cm7', len: 1.5, say: 'Dreamy, bluesy, smooth.' },
      { name: 'V7 to I', chords: 'G7 C', len: 1.5, say: 'B and F in G7 slide to C and E.' },
      { name: 'ii V I', chords: 'Dm7 G7 Cmaj7', len: 1.3, say: 'The most used move in jazz and soul.' },
    ],
    guitar: 'Open sevenths are often easier than the plain chords: lift one finger from E, A or Am and you have E7, A7 or Am7.',
    piano: 'Leave out the 5 if your hand is full. The 3 and the 7 carry the colour.',
    bass: 'Adding the b7 under a dominant chord makes it groove: root, 5, b7, octave.',
    tasks: [
      { ask: 'Listen. Which chord is this?', options: ['Major 7 (dreamy)', 'Dominant 7 (bluesy)'], chords: 'Cmaj7', len: 1.8, why: 'The 7th sits just a half step below the root, which gives the soft shimmer.' },
      { ask: 'Tap the note that turns G into G7.', tap: 'F', why: 'The b7 of G is F.' },
      { ask: 'Which chord of a major key is naturally a dominant 7?', options: ['V', 'I', 'ii'], why: 'Only the V has a major third and a flat seventh.' },
    ],
  },
  {
    id: 'meter', level: 'Intermediate', title: 'Meter, swing and syncopation',
    idea: 'How you divide the beat, and what you accent, is what makes a groove.',
    text: [
      '6/8 has six quick counts but only two real beats: ONE two three FOUR five six. It rocks and sways. 3/4 has three real beats. Same six eighth notes, different pulse.',
      'Swing makes each pair of eighths long–short instead of even. Syncopation puts the weight where the ear does not expect it, on an "and", or leaves out a strong beat. A little goes a long way.',
    ],
    examples: [
      { name: '6/8', notes: 'C3 E3 G3 G2 E3 G3 C3 E3 G3 G2 E3 G3', len: 0.24, say: 'Two big beats, each split in three.' },
      { name: 'Swing', notes: 'C3 - G3 C3 - G3 C3 - G3 C3 - G3', len: 0.18, say: 'Long–short, long–short.' },
      { name: 'Syncopated', notes: 'C3 - - C3 - - C3 - C3 - - C3 - - C3 -', len: 0.18, say: 'Hits at 1, the "a" of 1 and the "and" of 2: 3 + 3 + 2.' },
    ],
    guitar: 'For 3 + 3 + 2, keep strumming down-up all the time and just accent strums 1, 4 and 7. Your hand keeps the time; the accents make the groove.',
    piano: 'Hold steady quarter notes in the left hand while the right plays the syncopation. Slow first, then faster.',
    bass: 'Play short notes and lock the odd accents with the kick drum. The rests are part of the line.',
    tasks: [
      { ask: 'How many main beats do you feel in one bar of 6/8?', options: ['Two', 'Three', 'Six'], why: 'Two groups of three.' },
      { ask: 'Listen. Straight or swung?', options: ['Swung', 'Straight'], notes: 'C3 - G3 C3 - G3 C3 - G3 C3 - G3', len: 0.18, why: 'Long–short, long–short.' },
    ],
  },

  // ---------- Advanced ----------
  {
    id: 'inversions', level: 'Advanced', title: 'Inversions and slash chords',
    idea: 'Put a note other than the root at the bottom and the chord stays the same but leans somewhere.',
    text: [
      'C/E means a C chord with E in the bass. With the 3 at the bottom it is first inversion; with the 5 at the bottom, second. They sound lighter and less settled than the root position.',
      'Their best use is a smooth bass line. C G Am has the bass jumping about. C G/B Am walks down: C, B, A. Moving each voice by the smallest step like this is called voice leading, and it makes simple chords sound written, not strummed.',
    ],
    examples: [
      { name: 'Three ways to play C', notes: 'C3+E3+G3+C4 E3+G3+C4 G2+C3+E3+G3', len: 1.3, root: 'C', say: 'C in the bass, then E, then G.' },
      { name: 'Jumping bass', chords: 'C G Am G', len: 1.1, say: 'All root position.' },
      { name: 'Walking bass', notes: 'C3+E3+G3+C4 B2+D3+G3+B3 A2+E3+A3+C4 G2+B2+D3+G3', len: 1.1, say: 'C, G/B, Am, G. The bass goes down one step at a time.' },
    ],
    guitar: 'G/B is easy: x20033 or just x20003 (frets from the thickest string; x is not played). Use it between C and Am in any fingerpicked song. D/F# (200232, thumb or first finger on the low F#) does the same job between G and Em.',
    piano: 'Keep the notes two chords share and move the others the shortest way. From C (C E G) to F, play C F A, not F A C.',
    bass: 'You decide the inversion. If the guitar plays C and you play E, the band is playing C/E. That is a lot of power; use it on purpose.',
    tasks: [
      { ask: 'In G/B, which note is at the bottom?', options: ['B', 'G', 'D'], why: 'The letter after the slash is the bass note.' },
      { ask: 'Tap the bass note that joins C and Am by step.', tap: 'B', why: 'C, B, A. The chord on top is G/B.' },
      { ask: 'What is good voice leading?', options: ['Each note moves as little as possible', 'Every chord starts on its root', 'The melody never repeats'], why: 'Small moves sound smooth.' },
    ],
  },
  {
    id: 'colour', level: 'Advanced', title: 'Sus, add and extended chords',
    idea: 'Swap or add one note to change the colour of a chord without changing its job.',
    text: [
      'Sus chords replace the 3 with the 2 or the 4. With no third they are neither major nor minor, and sus4 begs to fall back to the 3. Add9 keeps the triad and puts the 9 (the 2, an octave up) on top: open and bright.',
      'Keep stacking thirds past the 7 and you get 9, 11 and 13. The rule: a 9 chord includes the 7; add9 does not. Cmaj9 can stand in for C, Dm9 for Dm, G13 for G7. Same job, richer coat.',
    ],
    examples: [
      { name: 'Sus and back', chords: 'Dsus4 D Dsus2 D', len: 1, say: 'The third leaves, then comes home.' },
      { name: 'Add9', chords: 'C Cadd9 G', len: 1.2, say: 'The D on top connects straight into G.' },
      { name: 'Dressed-up ii V I', chords: 'Dm9 G13 Cmaj9', len: 1.5, say: 'Dm G C in evening clothes.' },
    ],
    guitar: 'On an acoustic, open D with your little finger on and off (Dsus4, D, Dsus2) fills a whole intro. Cadd9 keeps two fingers still when you change to G.',
    piano: 'Play root and 7 in the left hand, 3, 9 and 13 in the right. Spread out, they ring; bunched up low, they turn to mud.',
    bass: 'Leave the colours to the others. If you play the third under a sus chord you cancel the sus.',
    tasks: [
      { ask: 'What does a sus4 chord leave out?', options: ['The 3', 'The 5', 'The root'], why: 'The 4 takes the place of the 3.' },
      { ask: 'What is the difference between C9 and Cadd9?', options: ['C9 also has the b7', 'Cadd9 has no 3', 'There is none'], why: 'Add means add only that note.' },
      { ask: 'Tap the note that turns C into Cadd9.', tap: 'D', why: 'The 9 is the 2, an octave higher.' },
    ],
  },
  {
    id: 'borrowed', level: 'Advanced', title: 'Borrowed chords',
    idea: 'Take a chord from the minor key with the same home, use it in major, and go back.',
    text: [
      'C major and C minor share a home but not their chords. Borrow from C minor and you get Fm (iv), Bb (bVII), Ab (bVI) and Eb (bIII). The listener stays home but the light changes.',
      'IV to iv is the classic heartbreak: one note, 6, drops to b6. bVII to IV to I is the big open rock sound. bVI bVII I climbs into the last chorus like a hero.',
    ],
    examples: [
      { name: 'IV to iv', chords: 'C F Fm C', len: 1.3, say: 'A falls to Ab, then to G. That is the lump in the throat.' },
      { name: 'Rock bVII', chords: 'G F C G', len: 1.1, say: 'I bVII IV I in G.' },
      { name: 'Hero climb', chords: 'C Ab Bb C', len: 1.2, say: 'bVI bVII I.' },
    ],
    guitar: 'In G, the borrowed iv is Cm (barre at fret 3) and bVII is F. In D they are Gm and the open C chord, which makes D a good key to try this in.',
    piano: 'Play C–F–A, then lower A to Ab. One finger, one half step, whole mood changed.',
    bass: 'Roots still work, but try holding the 1 under IV and iv. The still bass makes the falling note stand out.',
    tasks: [
      { ask: 'F becomes Fm. Tap the new note.', tap: 'Ab', why: 'The third drops from A to Ab.' },
      { ask: 'In D major, what is bVII?', options: ['C', 'C#dim', 'Bm'], why: 'A whole step below home, played major.' },
      { ask: 'Listen to the third chord. What happened?', options: ['IV turned minor', 'It changed key', 'It went to V'], chords: 'C F Fm C', len: 1.3, why: 'F to Fm: a borrowed iv.' },
    ],
  },
  {
    id: 'secondary', level: 'Advanced', title: 'Secondary dominants',
    idea: 'Any chord can have its own V7. Use it to lean hard into that chord.',
    text: [
      'V7 pulls to I. Borrow that trick for another chord: to push into Am in the key of C, play the V7 of Am, which is E7. We write it V7/vi, "five of six".',
      'To find it: go up a fifth from your target and make it a dominant 7. You can spot one in a chart when a chord that should be minor is suddenly major or a 7: A7 in C, or E7 in C. The out-of-key note is always the third, which leads up into the target.',
    ],
    examples: [
      { name: 'Into vi', chords: 'C E7 Am F', len: 1.2, say: 'G# in E7 leads up to A.' },
      { name: 'Into ii', chords: 'C A7 Dm G C', len: 1.1, say: 'C# in A7 leads up to D.' },
      { name: 'Into V', chords: 'G A7 D G', len: 1.1, say: 'V of V. A favourite in country and old rock.' },
    ],
    guitar: 'E7, A7, D7 and B7 are all open chords, so in C and G these cost you nothing. In G, try B7 before Em.',
    piano: 'From C to E7, move G up to G#, C down to B, and add D. Watch the G# rise to A when Am arrives.',
    bass: 'Play the third of the dominant just before the change: G# under E7 steps right into A.',
    tasks: [
      { ask: 'Which chord leans into Em?', options: ['B7', 'E7', 'D7'], why: 'A fifth above E is B.' },
      { ask: 'Tap the note in E7 that is not in C major.', tap: 'G#', why: 'E G# B D. G# leads to A.' },
      { ask: 'What is A7 doing in the key of G?', options: ['Pulling to D, the V', 'Pulling to C, the IV', 'It is a mistake'], why: 'A7 is the V of D: V7/V.' },
    ],
  },
  {
    id: 'modes', level: 'Advanced', title: 'Modes',
    idea: 'Start a major scale on a different note and make that note home: seven scales, seven moods.',
    text: [
      'The easy way to hear them is against plain major or minor. Lydian is major with a #4: floating. Mixolydian is major with a b7: bluesy, open. Dorian is minor with a natural 6: cool, hopeful. Phrygian is minor with a b2: dark, Spanish.',
      'A mode lives in its chords. Keep the home chord coming back, and use a chord with the special note in it. Avoid a strong V7 to I elsewhere or the ear hears the parent key instead.',
    ],
    examples: [
      { name: 'Dorian', notes: 'A2 B2 C3 D3 E3 F#3 G3 A3', len: 0.4, say: 'A minor with F#. Then loop Am and D.' },
      { name: 'Mixolydian', notes: 'A2 B2 C#3 D3 E3 F#3 G3 A3', len: 0.4, say: 'A major with G instead of G#.' },
      { name: 'Lydian', notes: 'A2 B2 C#3 D#3 E3 F#3 G#3 A3', len: 0.4, say: 'A major with D#. It floats.' },
      { name: 'Phrygian', notes: 'A2 Bb2 C3 D3 E3 F3 G3 A3', len: 0.4, say: 'A minor with Bb.' },
      { name: 'Dorian loop', chords: 'Am D Am D', len: 1.1, say: 'i IV. The D major chord holds the F#.' },
    ],
    guitar: 'Let an open A string ring as a drone and play each scale above it on the D, G and B strings. Drones are where modes come alive on an acoustic.',
    piano: 'White keys only: D to D is Dorian, E Phrygian, F Lydian, G Mixolydian. Hold the low note down so it stays home.',
    bass: 'Repeat the root and touch the special note once a bar. Over i IV in Dorian, that is the natural 6.',
    tasks: [
      { ask: 'Which mode is major with a flat 7?', options: ['Mixolydian', 'Lydian', 'Dorian'], why: 'b7 gives the open, bluesy sound.' },
      { ask: 'Tap the note that makes A minor into A Dorian.', tap: 'F#', why: 'The natural 6 instead of F.' },
      { ask: 'Listen. Which mode?', options: ['Phrygian', 'Dorian', 'Mixolydian'], notes: 'A2 Bb2 C3 D3 E3 F3 G3 A3', len: 0.4, why: 'The first step is only a half step: b2.' },
    ],
  },
  {
    id: 'melody', level: 'Advanced', title: 'Melody over chords',
    idea: 'Land on chord notes on strong beats, and use the other notes to travel between them.',
    text: [
      'A note that is in the chord sounds settled. A note that is not creates pull. So put chord notes on beats 1 and 3 or on long words, and let the rest pass by quickly.',
      'The travellers have names. A passing note walks between two chord notes. A neighbour steps off and comes back. A suspension holds a note from the last chord, then falls. After a big leap, step back the other way: the ear likes the gap filled.',
    ],
    examples: [
      { name: 'Chord notes only', notes: 'C3 E3 G3 E3 C3', len: 0.5, say: 'Safe, a bit like a doorbell.' },
      { name: 'With passing notes', notes: 'C3 D3 E3 F3 G3 F3 E3 D3 C3', len: 0.35, say: 'D and F fill the gaps.' },
      { name: 'Leap, then step back', notes: 'C3 A3 G3 F3 E3', len: 0.5, say: 'Up a sixth, then down by step.' },
    ],
    guitar: 'Hold a C shape and find the melody around it with your spare fingers. That is how chord-melody and most fingerstyle arrangements are made.',
    piano: 'Chord in the left hand, melody in the right. Stop on any long note and ask: is it in the chord? If not, does it move to one that is?',
    bass: 'Your line is a melody too. Chord notes on the beat, passing notes between them: that is a walking bass.',
    tasks: [
      { ask: 'The chord is F. Tap all the notes that sound settled.', tap: 'F A C', why: 'F A C are the chord notes.' },
      { ask: 'The melody goes C D E over a C chord. What is D?', options: ['A passing note', 'A chord note', 'A wrong note'], why: 'It walks between two chord notes.' },
      { ask: 'You leapt up a sixth. What next?', options: ['Step back down', 'Leap up again', 'Stop'], why: 'Filling the gap sounds natural.' },
    ],
  },

  // ---------- Expert ----------
  {
    id: 'harmonic-minor', level: 'Expert', title: 'Harmonic and melodic minor',
    idea: 'Natural minor has a weak V. Raise note 7 and the pull comes back.',
    text: [
      'In A minor the V is Em, and it does not pull. Raise G to G# and it becomes E7, which does. That scale is harmonic minor: 1 2 b3 4 5 b6 7. The gap from b6 to 7 is three half steps, which gives it its dramatic, old-world colour.',
      'Melodic minor raises 6 as well, so the line up to home is smooth. Classical melodies often raise both going up and drop them coming down; jazz players use the raised form both ways. In real songs you mix all three freely.',
    ],
    examples: [
      { name: 'Harmonic minor', notes: 'A2 B2 C3 D3 E3 F3 G#3 A3', len: 0.42, say: 'Hear the wide gap from F to G#.' },
      { name: 'Melodic minor', notes: 'A2 B2 C3 D3 E3 F#3 G#3 A3', len: 0.42, say: 'Minor at the bottom, major at the top.' },
      { name: 'Weak V, strong V', chords: 'Am Dm Em Am Am Dm E7 Am', len: 0.95, say: 'First with Em, then with E7.' },
    ],
    guitar: 'In A minor just play E7 for Em. For a flamenco touch, play Am G F E and hang on the E: that last major chord holds the G#.',
    piano: 'Practise A harmonic minor over E7, not Am. The raised 7 belongs to the V chord.',
    bass: 'Walk E F# G# A up into Am. That is melodic minor doing its job.',
    tasks: [
      { ask: 'Tap the note harmonic minor raises in A minor.', tap: 'G#', why: 'G becomes G#, a half step below home.' },
      { ask: 'Why raise note 7 at all?', options: ['To make V a real dominant', 'To make the scale easier', 'To change key'], why: 'E7 needs G# to pull to Am.' },
      { ask: 'Listen. Which scale?', options: ['Harmonic minor', 'Melodic minor', 'Natural minor'], notes: 'A2 B2 C3 D3 E3 F3 G#3 A3', len: 0.42, why: 'The wide gap near the top gives it away.' },
    ],
  },
  {
    id: 'diminished', level: 'Expert', title: 'Diminished and augmented',
    idea: 'Chords built from equal steps have no clear home, so they can slide you almost anywhere.',
    text: [
      'A dim7 chord stacks minor thirds: 1 b3 b5 bb7. Because the steps are equal, any of its four notes can be the root, so there are only three different ones. Put it a half step below a chord and it pulls up like a V7. In fact C#dim7 is A7b9 without its root.',
      'An augmented chord stacks major thirds: 1 3 #5. There are only four of them. The #5 wants to climb a half step, so use it to turn I into IV, or as a V with extra lift.',
    ],
    examples: [
      { name: 'Climbing dim7', chords: 'C C#dim7 Dm G C', len: 1.1, say: 'The bass walks C, C#, D.' },
      { name: 'Augmented lift', chords: 'C Caug F', len: 1.4, say: 'G, G#, A: one voice climbs.' },
      { name: 'Dim7 on its own', chords: 'Bdim7', len: 2, say: 'Four notes, equal gaps, no home.' },
    ],
    guitar: 'A dim7 shape repeats every three frets: slide it up three and it is the same chord. One shape gives you all twelve names.',
    piano: 'Three dim7 chords cover the whole keyboard. Learn C, C# and D dim7 and you know them all.',
    bass: 'Fill the whole step between two roots with the half step between: C, C#, D. The band can put the dim7 on top.',
    tasks: [
      { ask: 'How many different dim7 chords are there?', options: ['3', '12', '4'], why: '12 notes divided into groups of 4.' },
      { ask: 'Tap the note that turns C into Caug.', tap: 'G#', why: 'The 5 goes up a half step.' },
      { ask: 'What does C#dim7 lead to most naturally?', options: ['Dm', 'C', 'F#'], why: 'Up a half step from its root.' },
    ],
  },
  {
    id: 'tritone-sub', level: 'Expert', title: 'Tritone substitution',
    idea: 'Swap a V7 for the 7 chord a tritone away. The pull stays; the bass gets smoother.',
    text: [
      'The pull in G7 comes from two notes, B and F. Db7 contains the same two (F and Cb, which is B). So Db7 can do G7’s job.',
      'The gain is the bass. Dm7 G7 Cmaj7 jumps in fifths. Dm7 Db7 Cmaj7 slides down by half steps. Use it on the last turn home, not every time, and check the melody note still fits the new chord.',
    ],
    examples: [
      { name: 'Plain ii V I', chords: 'Dm7 G7 Cmaj7', len: 1.4, say: 'Bass: D G C.' },
      { name: 'With the swap', chords: 'Dm7 Db7 Cmaj7', len: 1.4, say: 'Bass: D Db C. Sleek.' },
      { name: 'The shared notes', notes: 'F3+B3 E3+C4', len: 1.4, root: 'C', say: 'F and B close in to E and C, whichever chord is under them.' },
    ],
    guitar: 'Dm7 at fret 5, Db7 at fret 4, Cmaj7 at fret 3, all with the root on the A string. It is one hand sliding down a fret at a time.',
    piano: 'Keep F and B in the right hand and just change the bass from G to Db. You have made the substitution with one finger.',
    bass: 'You can do it alone: play Db while everyone else plays G7. Warn them first.',
    tasks: [
      { ask: 'What is the tritone sub for G7?', options: ['Db7', 'D7', 'Ab7'], why: 'Six half steps from G.' },
      { ask: 'Tap the two notes G7 and Db7 share.', tap: 'B F', why: 'The 3 and b7 swap places.' },
      { ask: 'What is the sub for E7 going to Am?', options: ['Bb7', 'B7', 'F#7'], why: 'E to Bb is a tritone, and Bb slides down to A.' },
    ],
  },
  {
    id: 'altered', level: 'Expert', title: 'Altered dominants',
    idea: 'Bend the 5 and 9 of a V7 to make the tension sharper before you let it go.',
    text: [
      'A dominant chord is already tense, so it can take more: b9, #9, b5 (#11), #5 (b13). Each altered note is a half step from a note of the next chord, so it resolves by sliding, not jumping. Keep the 3 and the b7; they hold the chord together.',
      'b9 suits minor keys: E7b9 to Am. The #9 has the major and minor third grinding together, a rock and funk favourite. Players often run melodic minor a half step above the root over these chords; that is the altered scale.',
    ],
    examples: [
      { name: 'G7b9 to C', notes: 'G2+B2+F3+Ab3 C3+E3+G3+C4', len: 1.7, say: 'Ab slides down to G.' },
      { name: 'E7#9', notes: 'E3+G#3+D4+G4', len: 2, say: 'G# and G in one chord: crunchy.' },
      { name: 'E7#9 to Am', notes: 'E3+G#3+D4+G4 E3+A3+C4', len: 1.7, root: 'A', say: 'All that grit, then rest.' },
    ],
    guitar: 'E7#9 as a movable shape is x7678x. Let the low E ring under it. On an acoustic, pick it rather than strum so each note speaks.',
    piano: 'Left hand: 3 and b7. Right hand: a major triad on the b5. Over G7 that is Db major, and you have b5, b7 and b9 at once.',
    bass: 'Stay on the root. The stranger the chord on top, the plainer you should be.',
    tasks: [
      { ask: 'Which two notes must an altered dominant keep?', options: ['3 and b7', '5 and 9', 'Root and 5'], why: 'They are what makes it a dominant.' },
      { ask: 'Tap the b9 of G7.', tap: 'Ab', why: 'A half step above the root. It falls to G over C.' },
    ],
  },
  {
    id: 'modulation', level: 'Expert', title: 'Changing key inside a song',
    idea: 'Move home itself. Do it suddenly for a lift, or through a shared chord so nobody sees the join.',
    text: [
      'A pivot chord belongs to both keys. Em is vi in G and ii in D: play it as one, leave as the other. Follow with the new key’s V7 to prove the point. Until you hear that V7 land, the ear still believes the old home.',
      'The direct change just jumps, often up a half or whole step for the last chorus. Other routes: hold one common note while the chords change under it, or slip to the relative minor for the bridge. Always check the singer’s range before you go up.',
    ],
    examples: [
      { name: 'Pivot, G to D', chords: 'G C Em A7 D', len: 1.2, say: 'Em is the hinge, A7 makes it official.' },
      { name: 'Straight up a step', chords: 'G C D G E7 A D E A', len: 0.85, say: 'E7 kicks the door open to A.' },
      { name: 'To the relative minor', chords: 'C F G C E7 Am', len: 1, say: 'E7 turns the light down into Am.' },
    ],
    guitar: 'With G shapes, moving up a step for the last chorus means A shapes, not moving the capo mid-song. Practise the chorus in both keys first.',
    piano: 'List the chords of both keys and circle what they share. Close keys on the circle of fifths share four or more.',
    bass: 'Lead the way. Walk up to the new V and sit on it for a bar; you are the one telling people home has moved.',
    tasks: [
      { ask: 'Which chord belongs to both G and D major?', options: ['Em', 'C', 'F'], why: 'vi in G, ii in D.' },
      { ask: 'What confirms the new key best?', options: ['Its V7 going to I', 'Playing louder', 'Its iii chord'], why: 'V7 to I is the strongest sign of home.' },
      { ask: 'Tap the note that D major has and G major does not.', tap: 'C#', why: 'It is also the third of A7, the new V.' },
    ],
  },
  {
    id: 'polyrhythm', level: 'Expert', title: 'Odd meters and polyrhythm',
    idea: 'Count odd bars as groups of 2 and 3. Stack two pulses at once and you get a polyrhythm.',
    text: [
      '5/4 is usually 3 + 2. 7/8 is often 2 + 2 + 3. Do not count to seven; feel short, short, long. The melody and accents should agree on the grouping, or it just sounds like a mistake.',
      '3 over 2 means three even notes in the time of two. Say "nice cup of tea": nice is both together, then cup, of, tea. A hemiola is the same idea across bars: two bars of three felt as three groups of two, a classic way to slow down into an ending.',
    ],
    examples: [
      { name: '5/4 (3 + 2)', notes: 'C3 G3 G3 E3 G3 C3 G3 G3 E3 G3', len: 0.4, say: 'ONE two three FOUR five.' },
      { name: '7/8 (2 + 2 + 3)', notes: 'C3 G3 C3 G3 C3 G3 G3 C3 G3 C3 G3 C3 G3 G3', len: 0.26, say: 'Short, short, long.' },
      { name: '3 over 2', notes: 'C3+G3 - G3 C3 G3 - C3+G3 - G3 C3 G3 - C3+G3 - G3 C3 G3 -', len: 0.22, say: 'Low plays 2, high plays 3.' },
    ],
    guitar: 'Thumb plays the 2 on a bass string, fingers play the 3 on a high one. Tap it on your knees first; when hands know it, move it to the strings.',
    piano: 'Left hand 2, right hand 3. Start by playing the combined rhythm with both hands, then let each hand hear its own part.',
    bass: 'In odd meters, play the first note of each group and nothing else. You become the map the others read.',
    tasks: [
      { ask: 'Listen. How many counts in each bar?', options: ['5', '4', '6'], notes: 'C3 G3 G3 E3 G3 C3 G3 G3 E3 G3', len: 0.4, why: '3 + 2.' },
      { ask: 'How is 7/8 easiest to feel?', options: ['Short short long (2 + 2 + 3)', 'Counting fast to seven', 'As 4/4 with a pause'], why: 'Small groups are easier than big numbers.' },
    ],
  },
  {
    id: 'reharmonise', level: 'Expert', title: 'Reharmonising a song',
    idea: 'Keep the melody, change the chords under it. This uses everything you have learned.',
    text: [
      'The one test is the melody note. It should be in the new chord, or be a colour of it (7, 9, 13). If the tune holds E, then C, Am, E, A and Fmaj7 all work, and each tells a different story.',
      'A good order to try: (1) swap I for vi or iii, IV for ii. (2) Add sevenths and ninths. (3) Put a secondary dominant before a chord you want to stress. (4) Borrow iv or bVII for one bar. (5) Smooth the bass with inversions or a tritone sub. Change one thing at a time, and stop while it still sounds like the song.',
    ],
    examples: [
      { name: 'Plain', chords: 'C Am F G C', len: 1, say: 'I vi IV V I.' },
      { name: 'Softer', chords: 'Cmaj7 Am7 Dm7 G7 Cmaj7', len: 1.1, say: 'Sevenths, and ii in place of IV.' },
      { name: 'Bolder', chords: 'Cmaj7 A7 Dm9 Db7 Cmaj9', len: 1.2, say: 'A secondary dominant and a tritone sub.' },
    ],
    guitar: 'Pick a song you play in open chords. Change only the second chord of each line and record both versions. Your ear will judge better the next day.',
    piano: 'Hold the melody note with your little finger and try every chord that contains it underneath.',
    bass: 'Change only the bass note under the same chords. It is the smallest reharmonisation and often the best one.',
    tasks: [
      { ask: 'The melody holds E. Which chord fits it without adding tension?', options: ['Am', 'Bb', 'Dm'], why: 'Am is A C E.' },
      { ask: 'Which chord can most easily replace IV?', options: ['ii', 'V', 'vii°'], why: 'They share two notes and the same job.' },
      { ask: 'The melody holds G. Tap the other two notes of the minor chord that has G as its middle note.', tap: 'E B', why: 'Em is E G B. It can stand in for G or C.' },
    ],
  },
];
