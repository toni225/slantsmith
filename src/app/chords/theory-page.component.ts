import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { FretboardComponent } from './fretboard.component';
import { BASS_TUNING } from '../../engines/guitar';
import { DIATONIC, chordFor, scaleNotes, spelling, type Mode } from '../../engines/chords';
import { CADENCES, INTERVALS, JOBS, JOB_NOTE, MODES, PROGRESSIONS, steps, type Example, type ModeInfo } from './theory';

// Start in the key the Chords page was last left in; changing it here doesn't change it there.
function savedKey(): { root: number; mode: Mode } {
  try {
    const s = JSON.parse(localStorage.getItem('slantsmith.chords') ?? '{}');
    return { root: s.root >= 0 && s.root < 12 ? s.root : 0, mode: s.mode === 'minor' ? 'minor' : 'major' };
  } catch {
    return { root: 0, mode: 'major' };
  }
}

const hz = (semisFromC4: number) => 440 * 2 ** ((semisFromC4 - 9) / 12);

const OCTAVE_DROP = { piano: 0, guitar: 12, bass: 24 }; // where each instrument sounds, in half steps below the piano view

@Component({
  selector: 'app-theory-page',
  imports: [NgTemplateOutlet, RouterLink, FretboardComponent, SectionNavComponent, TabNavComponent],
  templateUrl: './theory-page.component.html',
  styleUrl: './theory-page.component.css',
})
export class TheoryPageComponent {
  readonly intervals = INTERVALS;
  readonly cadences = CADENCES;
  readonly progressions = PROGRESSIONS;
  readonly modes = MODES;
  readonly jobNote = JOB_NOTE;
  readonly modeNames: Mode[] = ['major', 'minor'];
  readonly contents = [
    ['notes', 'Notes and steps'], ['intervals', 'Intervals'], ['scales', 'Scales and keys'], ['chords', 'Building chords'],
    ['jobs', 'What chords do'], ['cadences', 'Cadences'], ['progressions', 'Progressions'], ['modes', 'Modes'],
    ['borrowed', 'Borrowed chords and key changes'], ['rhythm', 'Rhythm and meter'], ['melody', 'Melody over chords'], ['guitar', 'On the guitar'], ['bass', 'On the bass'],
  ];

  private readonly start = savedKey();
  readonly root = signal(this.start.root);
  readonly mode = signal<Mode>(this.start.mode);
  readonly keyNames = computed(() => Array.from({ length: 12 }, (_, i) => spelling(i, this.mode())[i]));
  readonly keyName = computed(() => `${this.keyNames()[this.root()]} ${this.mode()}`);
  readonly scale = computed(() => scaleNotes(this.root(), this.mode()));
  readonly stepPattern = computed(() => steps(this.scale().map((n) => n.semis)));
  readonly chords = computed(() =>
    DIATONIC[this.mode()].map((numeral, i) => ({ numeral, symbol: chordFor(numeral, this.root(), this.mode()).symbol, job: JOBS[this.mode()][i] })),
  );
  readonly relative = computed(() => {
    const m = this.mode(), r = this.root();
    const other: Mode = m === 'major' ? 'minor' : 'major';
    const rr = (r + (m === 'major' ? 9 : 3)) % 12;
    return `${spelling(rr, other)[rr]} ${other}`;
  });

  readonly view = signal<'piano' | 'guitar' | 'bass'>('piano');
  readonly bassTuning = BASS_TUNING;
  readonly pcs = computed(() => this.scale().map((n) => (this.root() + n.semis) % 12));
  readonly spelled = computed(() => spelling(this.root(), this.mode()));
  // A guitar sounds an octave below the piano view: middle C on the keys is C3 on the neck.
  readonly litGuitar = computed(() => this.sounding().map((s) => s + 48));
  readonly litBass = computed(() => this.sounding().map((s) => s + 36)); // a bass sounds two octaves below the piano view

  readonly playing = signal(''); // id of what is sounding, for button state
  readonly sounding = signal<number[]>([]); // piano keys (semitones from C4) sounding now
  // Two octaves of keys from C4; the key's notes marked, the root outlined.
  readonly piano = computed(() => {
    const pcs = new Set(this.scale().map((n) => (this.root() + n.semis) % 12));
    const on = new Set(this.sounding());
    const key = (s: number, x: number) => ({ x, inKey: pcs.has(s % 12), root: s % 12 === this.root(), on: on.has(s) });
    const white: ReturnType<typeof key>[] = [], black: ReturnType<typeof key>[] = [];
    for (let o = 0; o < 2; o++) {
      [0, 2, 4, 5, 7, 9, 11].forEach((st, w) => white.push(key(o * 12 + st, (o * 7 + w) * 20)));
      [[1, 0], [3, 1], [6, 3], [8, 4], [10, 5]].forEach(([st, w]) => black.push(key(o * 12 + st, (o * 7 + w + 1) * 20 - 6)));
    }
    return { white, black };
  });

  private ctx?: AudioContext;
  private out?: GainNode; // one per run, so Stop can silence notes already scheduled
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  // In-page links: a plain #hash would make the router leave the page, so scroll instead.
  jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }

  setKey(i: number) { this.root.set(i); }
  setMode(m: Mode) { this.mode.set(m); }

  // Each step: the piano keys (semitones from C4) to sound together, `len` seconds apart. Tapping what is playing stops it.
  private run(id: string, steps: number[][], len: number) {
    const was = this.playing();
    this.stop();
    if (was === id) return;
    this.ctx ??= new AudioContext();
    void this.ctx.resume();
    this.out = this.ctx.createGain();
    this.out.connect(this.ctx.destination);
    const t0 = this.ctx.currentTime + 0.05;
    this.playing.set(id);
    steps.forEach((keys, i) => {
      keys.forEach((k) => this.tone(hz(k - OCTAVE_DROP[this.view()]), t0 + i * len, len * 1.1, keys.length));
      this.timers.push(setTimeout(() => this.sounding.set(keys), 50 + i * len * 1000));
    });
    this.timers.push(setTimeout(() => this.stop(), 50 + steps.length * len * 1000 + 300));
  }

  stop() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.out?.disconnect();
    this.out = undefined;
    this.playing.set('');
    this.sounding.set([]);
  }

  private tone(f: number, t: number, len: number, voices: number) {
    const ctx = this.ctx!, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = f;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.3 / Math.max(2, voices), t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(gain).connect(this.out!);
    osc.start(t);
    osc.stop(t + len + 0.05);
  }


  playScale() {
    const notes = [...this.scale().map((n) => n.semis), 12];
    this.run('scale', notes.map((s) => [this.root() + s]), 0.35);
  }

  playChord(numeral: string, mode: Mode = this.mode()) {
    const c = chordFor(numeral, this.root(), mode);
    const lo = c.root < this.root() ? c.root + 12 : c.root; // keep chords above the tonic, inside the drawing
    this.run('chord-' + numeral, [c.semitones.map((s) => lo + s)], 1.2);
  }

  playInterval(semis: number) {
    const r = this.root();
    this.run('int-' + semis, [[r], [r + semis], [r, r + semis]], 0.6);
  }

  playExample(e: Example) {
    const len = e.numerals.length > 6 ? 0.55 : 0.9;
    this.run('ex-' + e.name, e.numerals.map((n) => {
      const c = chordFor(n, this.root(), e.mode);
      const lo = c.root < this.root() ? c.root + 12 : c.root;
      return c.semitones.map((s) => lo + s);
    }), len);
  }

  playMode(m: ModeInfo) {
    this.run('mode-' + m.name, [...m.semis, 12].map((s) => [this.root() + s]), 0.3);
  }

  modeNotes(m: ModeInfo) {
    const names = spelling(this.root(), m.semis[2] === 3 ? 'minor' : 'major');
    return m.semis.map((s) => names[(this.root() + s) % 12]).join(' ');
  }
}
