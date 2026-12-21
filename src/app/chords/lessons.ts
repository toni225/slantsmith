// Short theory lessons shown as disclosure rows on the Chords, Strumming and Lines pages.
export interface Lesson {
  title: string;
  text: string[];
}

export const CHORD_LESSONS: Lesson[] = [
  {
    title: 'How a chord is built',
    text: [
      'A chord is notes stacked in thirds from a root. Root, a major third (4 half steps) and a fifth (7) is a major chord: bright. Lower the third by one half step and it is minor: darker. That one note is the whole difference.',
      'Lower the fifth too and you get diminished, tense and unstable. Raise the fifth and it is augmented, dreamy and unresolved.',
    ],
  },
  {
    title: 'Roman numerals',
    text: [
      'Numerals name a chord by its place in the key, not its letter. In C major, I is C, IV is F, V is G. Capitals are major, small letters minor (ii, iii, vi), ° diminished.',
      'That is why a progression on this page follows the key: I-V-vi-IV is C G Am F in C and G D Em C in G. Same song, new key, nothing to relearn.',
    ],
  },
  {
    title: 'Reading the circle of fifths',
    text: [
      'Going clockwise, each chord is a fifth above the one before. Neighbours share almost all their notes, so they sound good next to each other.',
      'A key\u2019s chords sit together in one slice: the home major, the ones on either side (IV and V), and the three minors inside them (ii, vi, iii). Chords far across the circle sound surprising; a little goes a long way.',
    ],
  },
  {
    title: 'Colours: 7ths, 9ths and sus',
    text: [
      'Add notes above the triad for colour. A major 7th sounds soft and jazzy; a dominant 7th (on V) wants to resolve home; a minor 7th sounds smooth and relaxed.',
      '9ths, 11ths and 13ths keep stacking thirds: richer, more open. Sus chords swap the third for the 2nd or 4th, so the chord is neither major nor minor, floating until it resolves. add9 keeps the third and adds sparkle.',
    ],
  },
  {
    title: 'Inversions and smooth changes',
    text: [
      'A chord does not have to have its root at the bottom. C with E lowest is first inversion (C/E); with G lowest, second inversion (C/G).',
      'Pick the inversion that moves each note the least to the next chord. C to F feels smoother as C to F/C, where the bottom note stays put. Bass lines that walk by step (C, C/B, Am) come from this.',
    ],
  },
  {
    title: 'Borrowed and passing chords',
    text: [
      'Borrow from the parallel key for colour: in C major, the minor key\u2019s Ab, Bb and Fm give an instant bittersweet or epic turn. They are the faint wedges on the circle.',
      'A secondary dominant is a V for some other chord: E7 before Am, D7 before G. It is the push that makes a turn sound planned.',
    ],
  },
  {
    title: 'How long each chord lasts',
    text: [
      'Harmonic rhythm is how often the chords change. One chord a bar feels steady; two a bar feels busy and pushing. Many choruses speed it up, and many verses slow it down.',
      'Changing on beat 1 sounds settled. Changing a half beat early (an anticipation) gives drive, the way pop and rock choruses often do.',
    ],
  },
];

export const RHYTHM_LESSONS: Lesson[] = [
  {
    title: 'Beats and subdivisions',
    text: [
      'The beat is what you tap your foot to. Split it in two and count "1 & 2 &": eighth notes. Split it in four, "1 e & a": sixteenths. Split it in three, "1 trip let": triplets.',
      'Every strum pattern sits on one of these grids. Pick the grid first, then choose which slots to strum.',
    ],
  },
  {
    title: 'Time signatures',
    text: [
      '4/4 groups beats in fours and is most songs. 3/4 groups them in threes, a waltz sway. 6/8 has two big beats, each split in three: a rolling, swaying feel at slow tempos and a gallop at fast ones.',
      'Count it out loud with the strongest stress on 1. If "1 2 3 4" feels wrong, try "1 2 3" or "1 2 3 4 5 6".',
    ],
  },
  {
    title: 'The backbeat',
    text: [
      'In most pop, rock and soul the snare hits beats 2 and 4. That is the backbeat, and it is why people clap on 2 and 4.',
      'On guitar, accent 2 and 4 (a harder down, or a chuck) and the strum locks in with any drummer.',
    ],
  },
  {
    title: 'Syncopation',
    text: [
      'Syncopation is stress where you do not expect it: on an "&" instead of a beat, or a missed strum on a beat. It makes a rhythm feel like it is pushing or dancing.',
      'The classic move: strum the "&" of 2 and hold through beat 3. The missing strum on 3 is what you notice.',
    ],
  },
  {
    title: 'Swing and straight',
    text: [
      'Straight eighths split the beat evenly. Swung eighths make the first longer and the "&" shorter, roughly two thirds and one third, like a triplet with the middle left out.',
      'Blues, jazz, shuffles and a lot of country swing. Rock, pop and funk mostly play straight. Mixing them in one band sounds sloppy, so agree first.',
    ],
  },
  {
    title: 'Groove and the pocket',
    text: [
      'A groove is a pattern repeated with steady time until the body moves. Being "in the pocket" means sitting exactly with the drums, sometimes a hair behind the beat for a laid-back feel.',
      'Play with a metronome on 2 and 4 only. When it sounds like a snare, not a click you are chasing, you are in the pocket.',
    ],
  },
  {
    title: 'Tempo and feel',
    text: [
      'Tempo sets the mood before any chord does. 60 to 80 BPM is a ballad, 90 to 110 a walk or a groove, 120 to 130 dance and pop, 140 up punk and drive.',
      'Half-time keeps the tempo but puts the backbeat on 3 only, so a fast song feels big and slow without changing the count.',
    ],
  },
];

export const LINE_LESSONS: Lesson[] = [
  {
    title: 'Chord tones first',
    text: [
      'The safest notes under a chord are the chord\u2019s own: root, third and fifth (and the 7th if there is one). Land on them on the beat and the line always fits.',
      'The root on beat 1 tells the ear what the chord is. Everything after that is decoration.',
    ],
  },
  {
    title: 'Root motion',
    text: [
      'How the bass moves between chords shapes the whole song. Down a fifth (G to C) sounds strong and final. Up or down a step sounds smooth. Up a fourth or down a third sounds natural and common.',
      'If a change sounds clumsy, try a different inversion so the bass moves by step.',
    ],
  },
  {
    title: 'Approach notes',
    text: [
      'An approach note is the note just before the next chord\u2019s root, a half or whole step away, on the last beat of the bar. It leads the ear to the change.',
      'Half step below is the strongest pull. Walking bass lines are mostly chord tones on beats 1 and 3 and approach notes on 4.',
    ],
  },
  {
    title: 'Octaves and fifths',
    text: [
      'Root and fifth, or root and octave, fit almost any chord, major or minor, because they leave out the third. That is why they are the first lines most players learn.',
      'On bass, the octave is two strings up and two frets over; the fifth is one string up and two frets over.',
    ],
  },
  {
    title: 'Pentatonic riffs',
    text: [
      'The minor pentatonic (1 b3 4 5 b7) has no clashing notes, so riffs built from it work over a whole blues or rock song. The major pentatonic (1 2 3 5 6) does the same for sunny pop and country.',
      'Add the b5 to the minor pentatonic and you have the blues scale, the gritty note in nearly every rock riff.',
    ],
  },
  {
    title: 'Lock with the kick',
    text: [
      'A bass line feels tight when its notes land with the kick drum. Learn the kick pattern, then play the root on every kick and fill in between.',
      'Rests matter as much as notes. A short, muted note leaves room for the snare and makes the groove breathe.',
    ],
  },
  {
    title: 'Riffs, fills and space',
    text: [
      'A riff is a short line repeated until it is the song\u2019s signature. Keep it to one or two bars, and repeat it exactly.',
      'Save fills for the end of a phrase (every 4th or 8th bar) and keep the rest simple. A singer needs room; the line should step back when the vocal comes in.',
    ],
  },
];
