import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { TheoryRowsComponent } from './theory-rows.component';
import { LINE_LESSONS } from './lessons';
import { chordFor, spelling } from '../../engines/chords';
import { LINES, lineNotes, tab, type Instrument, type LinePattern } from '../../engines/lines';
import { barSeconds, counts, slotTimes } from '../../engines/strum';
import { chordsState } from './strum-page.component';

const STORE_KEY = 'slantsmith.lines';
const [BPM_MIN, BPM_MAX, BPM_STEP] = [40, 200, 5];
const STRINGS: Record<Instrument, string[]> = { bass: ['E', 'A', 'D', 'G'], guitar: ['E', 'A', 'D', 'G', 'B', 'e'] };

function saved(): { instrument: Instrument; id: string; bpm: number | null } {
  const fresh = { instrument: 'bass' as Instrument, id: 'bass-root-five', bpm: null };
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}');
    const p = LINES.find((l) => l.id === s.id);
    if (!p) return fresh;
    return { instrument: p.instrument, id: p.id, bpm: s.bpm >= BPM_MIN && s.bpm <= BPM_MAX ? s.bpm : null };
  } catch {
    return fresh;
  }
}

const AHEAD = 1.5; // seconds of audio kept queued

@Component({
  selector: 'app-lines-page',
  imports: [RouterLink, TabNavComponent, SectionNavComponent, TheoryRowsComponent],
  templateUrl: './lines-page.component.html',
  styleUrl: './lines-page.component.css',
})
export class LinesPageComponent {
  readonly instruments: Instrument[] = ['bass', 'guitar'];
  readonly lessons = LINE_LESSONS;
  private readonly start = saved();
  readonly instrument = signal<Instrument>(this.start.instrument);
  readonly list = computed(() => LINES.filter((l) => l.instrument === this.instrument()));
  readonly id = signal(this.start.id);
  readonly pattern = computed(() => LINES.find((l) => l.id === this.id())!);
  readonly bpm = signal(this.start.bpm ?? this.pattern().bpm);
  readonly bpmMin = BPM_MIN;
  readonly bpmMax = BPM_MAX;
  readonly chords = chordsState();
  readonly chordNow = signal(0); // index into the progression, one chord a bar
  readonly playing = signal(false);
  readonly now = signal(-1);

  private chordAt(i: number) {
    const prog = this.chords.progression;
    return chordFor(prog[i % prog.length], this.chords.root, this.chords.mode);
  }
  readonly chordName = computed(() => this.chordAt(this.chordNow()).symbol);
  // The bar shown (and played next): notes, tab positions and labels for the chord sounding now.
  readonly bar = computed(() => this.barFor(this.chordNow()));
  readonly strings = computed(() => STRINGS[this.instrument()]);

  private ctx?: AudioContext;
  private out?: GainNode; // one per Play, so Stop silences notes already scheduled
  private readonly timers = new Set<ReturnType<typeof setTimeout>>(); // pending, so Stop can cancel every one

  constructor() {
    effect(() => localStorage.setItem(STORE_KEY, JSON.stringify({ id: this.id(), bpm: this.bpm() })));
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  private barFor(i: number) {
    const p = this.pattern(), c = this.chordAt(i), next = this.chordAt(i + 1);
    const notes = lineNotes(p, c.root, c.semitones[1] === 3, next.root);
    const names = spelling(this.chords.root, this.chords.mode);
    const pos = tab(notes, p.instrument);
    const cnt = counts(p.meter, notes.length);
    const n = STRINGS[p.instrument].length;
    return notes.map((ns, k) => {
      const frets: (number | null)[] = Array(n).fill(null);
      pos[k].forEach(([s, f]) => (frets[s] = f));
      const label = ns.length ? ns.map((m) => names[m % 12]).join(' and ') : 'rest';
      return { notes: ns, frets: frets.reverse(), count: cnt[k], label: `${cnt[k] || 'between'}: ${label}`, onBeat: notes.length === 4 || k % (notes.length / 4) === 0 };
    });
  }

  setInstrument(i: Instrument) {
    if (i === this.instrument()) return;
    this.instrument.set(i);
    this.pick(this.list()[0]);
  }

  // On a phone the player sits above the list, often scrolled away: bring it back so the change is seen and heard.
  pick(p: LinePattern, player?: HTMLElement) {
    player?.scrollIntoView({ block: 'nearest' });
    if (p.id === this.id()) return;
    this.id.set(p.id);
    this.bpm.set(p.bpm);
    if (this.playing()) { this.stop(); this.play(); }
  }

  tempo(dir: 1 | -1) {
    this.bpm.update((b) => Math.min(BPM_MAX, Math.max(BPM_MIN, b + dir * BPM_STEP)));
  }

  toggle() {
    if (this.playing()) this.stop();
    else this.play();
  }

  play() {
    this.ctx ??= new AudioContext();
    void this.ctx.resume();
    this.out = this.ctx.createGain();
    this.out.connect(this.ctx.destination);
    this.playing.set(true);
    this.chordNow.set(0);
    this.schedule(this.ctx.currentTime + 0.05, 0);
  }

  private later(fn: () => void, ms: number) {
    const id = setTimeout(() => { this.timers.delete(id); fn(); }, Math.max(0, ms));
    this.timers.add(id);
  }

  stop() {
    this.timers.forEach(clearTimeout);
    this.timers.clear();
    this.out?.disconnect();
    this.out = undefined;
    this.playing.set(false);
    this.now.set(-1);
  }

  // Bars are queued AHEAD seconds before they sound: a hidden tab runs timers up to ~1 s late, and the notes are already on the audio clock by then.
  private schedule(at: number, chord: number) {
    const ctx = this.ctx!, p = this.pattern(), bpm = this.bpm();
    const slots = this.barFor(chord), times = slotTimes(p, bpm);
    const lead = (at - ctx.currentTime) * 1000;
    slots.forEach((s, i) => {
      const len = (times[i + 1] ?? barSeconds(p, bpm)) - times[i];
      s.notes.forEach((m) => this.pluck(m, at + times[i], p.instrument === 'bass' ? len * 0.92 : Math.max(len, 0.7), s.notes.length));
      this.later(() => { if (i === 0) this.chordNow.set(chord % this.chords.progression.length); this.now.set(i); }, lead + times[i] * 1000);
    });
    const next = at + barSeconds(p, bpm);
    this.later(() => this.schedule(next, chord + 1), (next - ctx.currentTime - AHEAD) * 1000);
  }

  // A plucked string: sawtooth through a low-pass, a fast attack and a decay. Bass is darker and cut short like a muted note.
  private pluck(midi: number, t: number, len: number, voices: number) {
    const ctx = this.ctx!, osc = ctx.createOscillator(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();
    const bass = this.instrument() === 'bass';
    osc.type = 'sawtooth';
    osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    filter.type = 'lowpass';
    filter.frequency.value = bass ? 700 : 2400;
    const peak = (bass ? 0.5 : 0.28) / Math.max(1, voices);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(peak, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(peak * 0.4, t + Math.min(0.15, len));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(filter).connect(gain).connect(this.out!);
    osc.start(t);
    osc.stop(t + len + 0.05);
  }
}
