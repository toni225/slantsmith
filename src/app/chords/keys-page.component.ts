import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { TheoryRowsComponent } from './theory-rows.component';
import { chordFor, spelling } from '../../engines/chords';
import { NOTE_NAMES } from '../../engines/guitar';
import { MELODY_HIGH, MELODY_LOW, capoOptions, voiceKeys } from '../../engines/keys';
import { chordsState } from './strum-page.component';
import { KEY_LESSONS, VOICES } from './keys';

const STORE_KEY = 'slantsmith.voice';
const midiHz = (m: number) => 440 * 2 ** ((m - 69) / 12);

function savedVoice(): { low: number; high: number } {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}');
    if (s.low >= 36 && s.high <= 96 && s.high - s.low >= 12) return { low: s.low, high: s.high };
  } catch { /* fall through */ }
  return { low: VOICES[2].low, high: VOICES[2].high }; // tenor range: a middle guess
}

@Component({
  selector: 'app-keys-page',
  imports: [RouterLink, SectionNavComponent, TabNavComponent, TheoryRowsComponent],
  templateUrl: './keys-page.component.html',
  styleUrls: ['./reading-page.css', './keys-page.component.css'],
})
export class KeysPageComponent {
  readonly voices = VOICES;
  readonly lessons = KEY_LESSONS;
  readonly chords = chordsState();
  readonly minor = this.chords.mode === 'minor';
  readonly keyName = (pc: number) => spelling(pc, this.chords.mode)[pc] + (this.minor ? 'm' : '');
  readonly note = (m: number) => NOTE_NAMES[m % 12] + (Math.floor(m / 12) - 1);

  private readonly start = savedVoice();
  readonly low = signal(this.start.low);
  readonly high = signal(this.start.high);
  readonly fits = computed(() => voiceKeys(this.low(), this.high()));
  readonly best = computed(() => this.fits()[0]?.pc);
  readonly byPitch = computed(() => [...this.fits()].sort((a, b) => a.tonic - b.tonic)); // low to high reads better than by room

  readonly target = signal(this.chords.root); // the key being looked at: starts at the Chords page's key
  readonly saved = signal(false);
  readonly progression = computed(() => this.chords.progression.map((n) => chordFor(n, this.target(), this.chords.mode).symbol));
  readonly capos = computed(() => capoOptions(this.target(), this.minor).map((o) => ({
    ...o,
    chords: this.chords.progression.map((n) => chordFor(n, o.shape, this.chords.mode).symbol),
  })));
  readonly range = computed(() => {
    const f = this.fits().find((k) => k.pc === this.target());
    return f ? `${this.note(f.tonic + MELODY_LOW)} to ${this.note(f.tonic + MELODY_HIGH)}` : '';
  });

  private ctx?: AudioContext;
  private out?: GainNode;

  constructor() {
    effect(() => localStorage.setItem(STORE_KEY, JSON.stringify({ low: this.low(), high: this.high() })));
    inject(DestroyRef).onDestroy(() => this.out?.disconnect());
  }

  setVoice(v: { low: number; high: number }) { this.low.set(v.low); this.high.set(v.high); }
  // Keep at least an octave between the two ends.
  moveLow(d: number) { this.low.update((l) => Math.max(36, Math.min(this.high() - 12, l + d))); this.hear([this.low()]); }
  moveHigh(d: number) { this.high.update((h) => Math.min(96, Math.max(this.low() + 12, h + d))); this.hear([this.high()]); }

  pick(pc: number) {
    this.target.set(pc);
    this.saved.set(false);
    const f = this.fits().find((k) => k.pc === pc);
    if (f) this.hear([f.tonic + MELODY_LOW], [f.tonic, f.tonic + 4 - (this.minor ? 1 : 0), f.tonic + 7], [f.tonic + MELODY_HIGH]);
  }

  // Write the key back to the Chords page's saved state, keeping everything else there.
  useKey() {
    try {
      const s = JSON.parse(localStorage.getItem('slantsmith.chords') ?? '{}');
      localStorage.setItem('slantsmith.chords', JSON.stringify({ ...s, root: this.target(), mode: this.chords.mode }));
      this.saved.set(true);
    } catch { /* storage full or blocked: nothing saved, button stays */ }
  }

  // Each argument is one step of notes sounded together, 0.6 s apart.
  hear(...steps: number[][]) {
    this.out?.disconnect();
    this.ctx ??= new AudioContext();
    void this.ctx.resume();
    this.out = this.ctx.createGain();
    this.out.connect(this.ctx.destination);
    const t0 = this.ctx.currentTime + 0.05;
    steps.forEach((notes, i) => notes.forEach((m) => {
      const osc = this.ctx!.createOscillator(), gain = this.ctx!.createGain(), t = t0 + i * 0.6;
      osc.type = 'triangle';
      osc.frequency.value = midiHz(m);
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.3 / Math.max(1.5, notes.length), t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
      osc.connect(gain).connect(this.out!);
      osc.start(t);
      osc.stop(t + 0.85);
    }));
  }
}
