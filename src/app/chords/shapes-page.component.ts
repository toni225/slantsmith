import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { ChordDiagramComponent } from './chord-diagram.component';
import { NOTE_NAMES, QUALITIES, voicings, voicingNotes, type Voicing } from '../../engines/guitar';

const STORE_KEY = 'slantsmith.shapes';

function saved(): { root: number; q: string } {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY) ?? 'null') ?? { root: JSON.parse(localStorage.getItem('slantsmith.chords') ?? '{}').root, q: '' };
    return { root: s.root >= 0 && s.root < 12 ? s.root : 0, q: QUALITIES.some((x) => x.id === s.q) ? s.q : '' };
  } catch {
    return { root: 0, q: '' };
  }
}

@Component({
  selector: 'app-shapes-page',
  imports: [TabNavComponent, SectionNavComponent, ChordDiagramComponent],
  templateUrl: './shapes-page.component.html',
  styleUrl: './shapes-page.component.css',
})
export class ShapesPageComponent {
  readonly names = NOTE_NAMES;
  readonly qualities = QUALITIES;
  private readonly start = saved();
  readonly root = signal(this.start.root);
  readonly q = signal(this.start.q);
  readonly quality = computed(() => QUALITIES.find((x) => x.id === this.q())!);
  readonly symbol = computed(() => NOTE_NAMES[this.root()] + this.q());
  readonly notes = computed(() => this.quality().intervals.map((i) => NOTE_NAMES[(this.root() + i) % 12]).join(' '));
  readonly shapes = computed(() => voicings(this.root(), this.q()));
  // Every chord type for this root, with its first shape, for the grid.
  readonly all = computed(() => QUALITIES.map((x) => ({ ...x, symbol: NOTE_NAMES[this.root()] + x.id, first: voicings(this.root(), x.id)[0] })));
  readonly sounding = signal(-1); // index of the shape playing

  private ctx?: AudioContext;
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    effect(() => localStorage.setItem(STORE_KEY, JSON.stringify({ root: this.root(), q: this.q() })));
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  describe(v: Voicing) {
    const strings = ['low E', 'A', 'D', 'G', 'B', 'high E'];
    const parts = v.frets.map((f, s) => `${strings[s]} ${f < 0 ? 'not played' : f === 0 ? 'open' : `fret ${f}${v.fingers[s] ? `, finger ${v.fingers[s]}` : ''}`}`);
    return `${this.label(v)}: ${parts.join('; ')}`;
  }

  label(v: Voicing) {
    return v.kind === 'Open' ? 'Open' : `${v.kind}, fret ${Math.min(...v.frets.filter((f) => f > 0))}`;
  }

  pick(id: string, card?: HTMLElement) {
    this.q.set(id);
    card?.scrollIntoView({ block: 'nearest' });
  }

  // A down-strum: each string 30 ms after the one below it, plucked and left to ring.
  play(v: Voicing, i: number) {
    this.ctx ??= new AudioContext();
    void this.ctx.resume();
    const ctx = this.ctx, t0 = ctx.currentTime + 0.03, notes = voicingNotes(v);
    notes.forEach((m, k) => {
      const t = t0 + k * 0.03, osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();
      osc.type = 'sawtooth';
      osc.frequency.value = 440 * 2 ** ((m - 69) / 12);
      filter.type = 'lowpass';
      filter.frequency.value = 2200;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.32 / notes.length, t + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      osc.connect(filter).connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1.9);
    });
    this.sounding.set(i);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.sounding.set(-1), 900);
  }
}
