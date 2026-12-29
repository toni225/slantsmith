---
name: Slantsmith
description: Offline rhyme, slant and grammar helper for songwriters. Studio at night.
colors:
  rich-mahogany: "#3F0D12"
  ruby-red: "#A71D31"
  lemon-chiffon: "#F1F0CC"
  soft-fawn: "#D5BF86"
  faded-copper: "#8D775F"
  booth-dark: "#29080C"
  lamp-lit: "#512220"
  dim-warm: "#B8936F"
  paper-chrome: "#E9E2B8"
  paper-lit: "#E7DFB4"
  paper-dim: "#6A4B3A"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1.29
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.4
  lyric:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.78
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.53
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  badge: "6px"
  control: "12px"
  button: "14px"
  card: "20px"
  sheet: "26px"
  pill: "22px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  base: "16px"
  lg: "20px"
  xl: "24px"
  xxl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ruby-red}"
    textColor: "{colors.lemon-chiffon}"
    rounded: "{rounded.button}"
    height: "52px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.lemon-chiffon}"
    rounded: "{rounded.control}"
    height: "44px"
  chip-rhyme:
    backgroundColor: "transparent"
    textColor: "{colors.lemon-chiffon}"
    rounded: "{rounded.pill}"
    height: "44px"
  lamp-card:
    backgroundColor: "{colors.lamp-lit}"
    textColor: "{colors.lemon-chiffon}"
    rounded: "{rounded.card}"
    padding: "16px 16px 14px"
  sheet:
    backgroundColor: "{colors.lamp-lit}"
    rounded: "{rounded.sheet}"
  active-word:
    backgroundColor: "{colors.ruby-red}"
    textColor: "{colors.lemon-chiffon}"
    rounded: "{rounded.badge}"
    padding: "1px 5px"
---

## Overview

Creative north star: **the lamp on the music stand**. A dark studio at night; the part you are working on sits in a warm pool of light and everything else steps back. Operate-mode app: standard phone patterns (bottom tabs, bottom sheets, real buttons and inputs), with the world showing only through palette, type, density and the lamp. Phone first, 390 px.

## Colors

Studio dark is the default. Mahogany is the page, booth-dark the chrome (tab bar, quick-rhyme bar, inputs), lamp-lit the one focused surface. Chiffon is lyric and body text (14.2:1 on mahogany); fawn is labels, counts and secondary text (9.1:1); dim-warm is unlit lyrics (5.8:1). Faded copper is for borders and icons only (3.9:1, never text).

Ruby is the record light, and only that: the tapped word, the saved dot, primary buttons, the selected tab. Never ruby text on mahogany (2.2:1). Text or a knob on ruby is always the fixed light chiffon `#f1f0cc`, never `var(--chiffon)` (that flips to mahogany in paper light: 2.2:1).

Paper light swaps the ground to chiffon, text to mahogany, labels to ruby (6.3:1) and dim text to paper-dim (6.7:1).

## Typography

One family, Manrope, self-hosted. Lyrics are the largest running text (18/32, weight 600 when lit, 500 when dim). Syllable counts and take numbers use tabular figures. Sentence case everywhere; no all-caps labels, no labels above headings.

## Layout

Single column at 390 px. Spacing stays on the 4 / 8 / 12 / 16 / 20 / 24 / 32 scale. Page gutter: 20 px on phone, 24 px on tablet, 32 px on desktop, the same on every screen. Tab-screen titles sit 20 px from the top at every width. The lamp card (and Rhymes' docked panel) insets 8 px inside the gutter so it reads as lifted. Group labels get 24 px above, 8 px below; the search field sits 16 px under the title; header to first content is 16 px. Lyric rows are a three-column grid: 28 px rhyme letter, text, 28 px syllable count. Touch targets at least 44 px.

## Responsive

Phone is the reference design (390 px); everything above it is that same world using the room it's been given, never just a wider gutter around an unchanged phone screen.

- **< 768 px (phone):** the baseline above. Overlay sheets, a single stacked list, bottom tab bar.
- **768–1023 px (tablet):** its own real layout per screen, not the phone screen scaled up and centred under a shadow — every screen below reflows something, even if more modestly than it does at desktop. The one exception by nature, not by omission, is the lyric editor, which stays one column at every width (see below).
- **≥ 1024 px (desktop):** the room a screen's tablet layout didn't yet have — wider columns, bigger gaps, more columns in a reflowed grid — not a second, different layout grafted on top. A screen that's one linear task stays one column at every width; give it room, not a split. The page itself grows with the window (`min(1600px, 94vw)`) on screens whose content can actually use it (Rhymes, Songs list) — a fixed 1100px cap left a visibly empty band on anything wider than a laptop, which looked unfinished rather than considered. Anything that would otherwise float disconnected in that reclaimed space (a status readout, a stray label) gets an explicit position near what it's about, not left to auto-placement.
  - **Rhymes** (built, the reference case): the permanent rhyme panel (no overlay, no scrim, no close button) starts at tablet, not desktop — stacked full-width below the word field from 768px (not enough room yet for a sidebar beside a usable word grid), a real side-by-side column from 1024px. The rhyme list itself reflows from a single column into a word grid (`repeat(auto-fill, minmax(240px, 1fr))`) at both widths — more columns as the window grows, not more empty margin.
  - **Songs list:** the "continue" lamp card stays full width at the top of the content column at every width from tablet up — it's the one lit thing on the screen, splitting it would fight the lamp-card rule. "Earlier" reflows into a fixed two-up grid at tablet (there's room for it; a single column of rows wastes the width), then a `repeat(auto-fill, minmax(280px, 1fr))` grid from desktop that gains columns as the window grows.
  - **Lyric editor:** stays one column at every width, tablet included — long lyric text needs a steady reading measure, and splitting the page defeats the point of an editor. The max content width still steps up with each breakpoint though, so it never reads as a narrow phone column adrift in a wide window: 480px (phone) → 560px (tablet) → 640px (desktop), with side padding widening alongside it. Section action buttons may sit a little tighter from desktop since a mouse doesn't need the full 44px, but never below it.
  - **Tap-to-rhyme (FR-23), inside the editor:** on phone, the usual bottom sheet. From 768px (tablet and up — a 640px modal plus margin already clears the tablet minimum) it becomes a centred modal dialog (640px wide, rounded on all four corners, no drag grabber) instead of the same narrow bottom-sheet card just floating mid-screen — the editor has no second column to dock a side panel into, unlike Rhymes' own permanent panel, so a dialog is the honest shape for a one-off lookup at any width past phone. Triggered by double-click (or double-tap), not a single click/tap — a single click has to stay a plain caret placement, or normal editing breaks.
  - **Settings:** two columns from tablet up, not just desktop — appearance (theme) on the left, size and behaviour (text size, lyric mode, hide explicit) on the right, grouped by what they affect, not split arbitrarily to fill space. The controls are compact, not reading-width text, so there's no need to wait for desktop's extra room; tablet just gets a tighter gap and side padding (24px/16px) than desktop's (48px/32px), since 760px of content barely clears the 768px tablet minimum.
  - **Mix help:** two columns from tablet up, same grouping principle as Settings — reference material you look up (the loudness table, EQ guide, delivery checklist) on the left, the two things you work through or search (the song-specific before-mastering checklist, the FAQ) on the right. 760px at tablet, widening to 880px at desktop, gap widening alongside it (20px → 32px). The FAQ (the one row that can run long once expanded) shares a grid row with Delivery rather than EQ at both widths, so its extra height becomes trailing space at the bottom of the shorter column instead of a gap partway down it. Phone keeps the artboard's single-column row order (EQ, Before mastering, Delivery, Q&A) unchanged.
  - **Main nav:** five places (Songs, Words, Music, Mix help, Settings). A bottom bar on phone and tablet; from 1024px a 96px side rail on booth-dark (icon over label, the same five; the body is padded to clear it). Changed 2026-12-21 from "bottom bar at every width": six tabs were crowded, and on a wide screen a rail is where the eye looks for navigation.
- **Hover:** every hover state sits behind `(hover: hover) and (pointer: fine)` so touch devices never get a stuck `:hover` state. A tablet in tablet mode gets none; a desktop with a mouse gets all of them.

## Elevation & Depth

Two levels only. The lamp card and sheets: a soft radial light from the top (fawn at about 16%) over lamp-lit, a neutral dark drop shadow (0 14px 36px, mahogany-black at 60%) and a faint top highlight. Everything else is flat. No coloured glows.

## Shapes

Radii grow with size: 6 px badges, 12 px controls, 14 px primary buttons, 20 px cards, 26 px sheet tops, full pills for rhyme chips. Rhyme families are encoded by letter plus line style: dotted for slant, solid for perfect, dashed badge border for a second dim family.

## Components

- **Lamp card**: the one focused thing on a screen (active section, last song, selected take, loudness table). One per screen.
- **Rhyme chip**: outlined pill; slant chips use a dotted fawn border and a small "slant" word.
- **Rhyme sheet**: bottom sheet over a dimmed screen; tabs Perfect / Slant / Phrase, each result has word, type and a plain reason.
- **Main nav**: five places on booth-dark, 12px labels; the selected one has a fawn bold label and its icon on a soft fawn pill (16%). Words opens Rhymes, Music opens Chords.
- **Section nav**: the pages inside Words (Rhymes, Dictionary, Writing) and Music (Learn, Chords, Shapes, Strumming, Lines, Melody, Theory, Ear, Keys). A segmented row on booth-dark above the page title, 44px links, the current page inverted chiffon (not ruby). Full width on phone, sized to its content from tablet.
- **Lines page** (`/chords/lines`): the player is the lamp card: Bass/Guitar segmented control (selected inverted chiffon), pattern name and the chord it plays over, then a tab staff on booth-dark: string names at the left, copper hairline strings (thinnest on top), fret numbers in chiffon bold, counts under, beats brighter, the slot sounding a ruby column. Round ruby Play, tempo stepper. Pattern list, deep dive and basics rows as on Strumming.
- **Chord diagram**: an SVG chord box, strings vertical, chiffon nut (or an "Nfr" label up the neck), × and o above, chiffon finger dots with the finger number in mahogany, the barre a rounded bar.
- **Fretboard**: frets 0-12, highest string on top (six for guitar, four for bass via `tuning`), copper frets, fawn strings, inlay dots; a note in the set is an outlined dot with its name, the root filled chiffon, a note sounding ruby. Scrolls sideways on a phone (min 580px wide) so the labels stay legible.
- **Learn page** (`/chords/learn`): instrument picker (segmented, inverted chiffon) above both columns. Lesson list = one disclosure per level, the open lesson inverted chiffon, a check when done. The lesson: title, one-line idea, then the lamp card (note names, the instrument, example chips; the one playing ruby), prose at 56ch, and one question at a time (right answer inverted chiffon, wrong ones dashed and struck through). Phone shows the list or the lesson; the page title is hidden inside a lesson.
- **Note pad** (`app-note-pad`): a tappable neck (open strings + five frets, 44px cells, thickest string at the bottom) or two octaves of 44px piano keys that scroll sideways. Root filled chiffon, other notes outlined, sounding ruby, wrong dashed. One tab stop, arrow keys inside. Piano key colours are fixed in both themes.
- **Sticky side column**: on Strumming, Lines, Theory, Melody and the reading pages, from tablet the lamp-card column sticks at 16px and scrolls inside itself when taller than the screen (12px inner padding keeps the card's shadow).
- **Placeholders** are fawn everywhere (`styles.css`); body text uses `text-wrap: pretty`.
- **Shapes page** (`/chords/shapes`): lamp card = root keys (selected ruby), the chord name large with formula and notes, its shapes as diagram buttons, up to nine, three across (the one sounding outlined ruby); the card sticks only on screens 900px or taller; beside it a grid of every chord type for the root (selected inverted chiffon). Theory rows below.
- **Melody page** (`/chords/melody`): lamp card = seven degree buttons (number, note, what it does), the picked one inverted chiffon, the one sounding ruby, its description under. Examples are rows with a round play button, name, the degrees one chunk per bar (never broken mid-bar) and a line of text. Same reading layout as Music theory.
- **Writing page** (`/writing`): lamp card = form chips (picked one inverted chiffon), an energy strip on booth-dark (fawn bars, width = bars, height = energy, initials under), a ruby "Start a song with this form" button. Rhyme schemes as booth-dark cards with the editor's letter badges.
- **Ear training** (`/chords/ear`): lamp card = quiz chips, the question, a full-width ruby Play button, answer buttons two-up; after answering the right one is inverted chiffon, a wrong pick dashed and struck through, the rest faded. Score and an outlined Next.
- **Keys and capo** (`/chords/keys`): lamp card = voice chips (inverted chiffon), two booth-dark steppers (lowest/highest), fitting keys as chips (picked one ruby, "best" marked). Reading column: all twelve keys, the progression on booth-dark, a ruby "Use" button, capo rows.
- **Theory rows**: a heading and disclosure rows (52px, hairline dividers, a chevron that turns), one shared component used on Chords, Strumming, Lines and Melody.
- **Switch**: ruby track when on, chiffon knob.
- **Grammar flag**: copper wavy underline, never ruby.
- **Chords page**: the pad is the instrument and the one lamp card. Top of the card is a display (booth-dark): the chord just heard, its notes, and a three-octave piano with those notes lit ruby (the piano is ivory and black in both themes). Under it a circle of fifths (SVG, C at the top): 12 major chords outside, their relative minors inside, the key's diminished chord in the centre. Chords of the key are booth-dark with chiffon text, the home chord has a chiffon outline, borrowed chords are faint (fawn text, no fill) but still play; the chord sounding is ruby. One tap plays, double tap adds; then a scrolling row of chord colours (selected = inverted chiffon chip, not ruby), and under it a Sound row in the same chip style (Soft keys, Piano, Organ, Guitar, Warm pad). The key folds into a pill in the header ("Key C major") that opens the Major/Minor + 12-key picker. The progression is a transport bar docked above the tab bar at every width, in two rows split by a hairline. Tools row: round ruby Play, Loop (inverted chiffon when on), tempo stepper, then at the right Put-into-song (a menu that opens upward, lists the last song's sections), Copy, Clear. Chords row: scrolling pills; tapping one selects it (inverted chiffon) and shows a move-earlier / move-later / remove group at the row's end. Any pill can be dragged to reorder (touch: hold, then drag): it lifts (lamp-lit fill, chiffon border, shadow, 6% larger) and follows the pointer while the others slide aside over 180 ms. The chord playing is ruby. Progression techniques and genres are disclosure rows like Mix help. Two columns from tablet up.
- **Key mix** (`app-key-mix`, in the Chords lamp card under the circle): wrapping chips of related keys (selected inverted chiffon). The picked key's chords get a dashed outline on the circle, drawn on top of the wedges, next to the home chord's solid one. Below: what the keys share, then two example lines with Hear and Add.
- **Build it up** (`app-build-up`, top of the second column): a booth-dark tension map, three levels (Tension on top, Away, Home) with each chord as a small outlined chip on its level, the one playing ruby; it scrolls sideways to the playing or newest chord. Then a Home / Away / Tension segmented control (opens on the usual next move) over 48px rows of chord + reason + plus sign, "Make it longer" rows, and an outlined Undo.
- **Dictionary page**: reads like a printed dictionary. Word field with a Random button (dice icon, secondary) beside it; an A-Z thumb index of 44px letter keys on booth-dark (current letter inverted chiffon, not ruby) that scrolls sideways on a phone and becomes two rows of 13 from tablet. Book view: the lamp card carries the page's guide words ("headwater – heartfelt", "H · page 16 of 64"); 40 entries a page, each the headword (17px bold) with an italic part-of-speech abbreviation in fawn (n., v., adj., adv.) and its first meaning as a two-line fawn gloss, reading down the column (one column on a phone, two from tablet, filled column by column). The word you came back from wears a soft fawn wash. Entry view: the lamp card has the word, "1 syllable · 5 meanings", and secondary buttons "Rhymes for …" and, when the word is also a form of another (hearts/heart), "Also see …"; meanings numbered under Noun / Verb / Adjective / Adverb labels. Both views end in a flip row: drawn chevrons (never ‹ › glyphs), word before / Page / word after, or Previous / "3 / 81" / Next. Left/right arrow keys flip too. Reading page widths: 480 / 560 / 640px.
- **Strumming page** (`/chords/strumming`, from a bordered link row above Chords' genre list): the player is the lamp card. Pattern name and meter/level, the chord being strummed at the right; a booth-dark slot grid, one column per slot (drawn down/up arrows, × for a chuck, B for bass, a dot for a miss, > over an accent), counts under, beats chiffon and off-beats fawn, the slot sounding ruby. Round ruby Play, tempo stepper. Pattern list as bordered buttons (selected = inverted chiffon), each with its arrow notation; then the deep dive and disclosure rows like Mix help. Phone one column; tablet two (player and list left, deep dive right); desktop 7:5 with a two-up list.
- **Music theory page** (`/chords/theory`, second link row on Chords): the key explorer is the lamp card: key title with a round ruby Play (scale), Major/Minor segmented control and 12 key buttons (selected ruby, as on Chords), a two-octave piano (fixed colours in both themes: key notes ivory, other keys dimmed copper, root dotted, the note sounding ruby), seven note cells on booth-dark with degree numbers, the step pattern, and a 4-up grid of the key's chords (numeral, symbol, job; ruby while sounding). Below or beside it: a wrapping row of 44px contents chips, then the reading column (68ch max) with outlined round play buttons beside each interval, cadence, progression and mode. Phone one column; from tablet the card sits in its own column, sticky when the screen is tall enough.
- **Chord row**: one line per section between its name and its lyrics, the progression as typed (`Am  F  C  G`, whitespace normalised to two spaces). Chiffon, 16px bold, tabular figures, a dashed copper underline. Its text starts exactly over the lyric text, not the box edge. Printed and exported with the section; an empty row doesn't print.
- **Checkbox**: 22×22, 6px radius (the badge token), copper border; checked fills ruby with a lemon-chiffon checkmark (the fixed off-white token, not the `chiffon` role - it must stay light on ruby in both themes).
- **Progress fill**: a 4px rounded track (faded copper at low opacity), ruby fill - Mix help's before-mastering checklist is the first use, under its disclosure-row subtitle.
- **Scrollbar**: hidden everywhere, globally - scrolling itself is untouched, just no bar drawn over it.

## Do's and Don'ts

- Do keep one lamp per screen. Don't light two things.
- Do use ruby only for record-light moments. Don't use it for decoration or text on dark.
- Do pair every colour cue with a letter, line style or word. Don't encode rhyme families by colour alone.
- Don't add glows, gradient text, eyebrow labels, or emoji icons.
