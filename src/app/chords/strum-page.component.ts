import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { TheoryRowsComponent } from './theory-rows.component';
import { RHYTHM_LESSONS } from './lessons';
import { chordFor, chordFrequencies, type Mode } from '../../engines/chords';
import { PATTERNS, barSeconds, slotTimes, slots, type Slot, type StrumPattern } from '../../engines/strum';

const STORE_KEY = 'slantsmith.strum';
const [BPM_MIN, BPM_MAX, BPM_STEP] = [40, 200, 5];

// The Chords page's key and progression, so the strum plays the writer's own chords. Broken data = C major, I.
export function chordsState(): { root: number; mode: Mode; progression: string[] } {
  const fresh = { root: 0, mode: 'major' as Mode, progression: ['I'] };
  try {
    const s = JSON.parse(localStorage.getItem('slantsmith.chords') ?? '{}');
    const root = s.root >= 0 && s.root < 12 ? s.root : 0;
    const mode: Mode = s.mode === 'minor' ? 'minor' : 'major';
    const progression: string[] = Array.isArray(s.progression) && s.progression.length ? s.progression : [mode === 'minor' ? 'i' : 'I'];
    progression.forEach((n) => chordFor(n, root, mode)); // throws on a numeral this version cannot read
    return { root, mode, progression };
  } catch {
    return fresh;
  }
}

function savedStrum(): { id: string; bpm: number | null } {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}');
    const id = PATTERNS.some((p) => p.id === s.id) ? s.id : PATTERNS[2].id;
    return { id, bpm: s.bpm >= BPM_MIN && s.bpm <= BPM_MAX ? s.bpm : null };
  } catch {
    return { id: PATTERNS[2].id, bpm: null };
  }
}

const ARROW: Record<string, string> = { D: 'Down', U: 'Up', X: 'Muted chuck', B: 'Bass note', '-': 'Miss' };

const AHEAD = 1.5; // seconds of audio kept queued

@Component({
  selector: 'app-strum-page',
  imports: [RouterLink, SectionNavComponent, TabNavComponent, TheoryRowsComponent],
  templateUrl: './strum-page.component.html',
  styleUrl: './strum-page.component.css',
})
export class StrumPageComponent {
  readonly patterns = PATTERNS;
  readonly lessons = RHYTHM_LESSONS;
  readonly arrowName = ARROW;
  // Short form for the pattern list, same symbols as the grid: ↓ ↑ × B ·
  readonly glyphs = (p: StrumPattern) => slots(p).map((s) => ({ D: '↓', U: '↑', X: '×', B: 'B', '-': '·' })[s.stroke]).join(' ');
  private readonly start = savedStrum();
  readonly id = signal(this.start.id);
  readonly pattern = computed(() => PATTERNS.find((p) => p.id === this.id())!);
  readonly bpm = signal(this.start.bpm ?? this.pattern().bpm);
  readonly slots = computed(() => slots(this.pattern()));
  readonly playing = signal(false);
  readonly now = signal(-1); // slot sounding, for the ruby light
  readonly chords = chordsState();
  readonly chordNow = signal(0); // index into the progression, one chord a bar
  readonly chordName = computed(() => chordFor(this.chords.progression[this.chordNow()], this.chords.root, this.chords.mode).symbol);
  readonly bpmMin = BPM_MIN;
  readonly bpmMax = BPM_MAX;

  private ctx?: AudioContext;
  private out?: GainNode; // one per Play, so Stop silences the bar already scheduled
  private readonly timers = new Set<ReturnType<typeof setTimeout>>(); // pending, so Stop can cancel every one

  constructor() {
    effect(() => localStorage.setItem(STORE_KEY, JSON.stringify({ id: this.id(), bpm: this.bpm() })));
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  // On a phone the player sits above the list, often scrolled away: bring it back so the change is seen and heard.
  pick(p: StrumPattern, player?: HTMLElement) {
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
    this.bar(this.ctx.currentTime + 0.05, 0);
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
  // Schedules one bar on the audio clock, lights each slot as it sounds, then queues the next bar.
  // Tempo or pattern changes take effect from the next bar.
  private bar(at: number, chord: number) {
    const ctx = this.ctx!, p = this.pattern(), bpm = this.bpm(), s = this.slots();
    const prog = this.chords.progression, numeral = prog[chord % prog.length];
    const notes = chordFrequencies(numeral, this.chords.root, this.chords.mode).map((f) => f / 2); // guitar range
    const times = slotTimes(p, bpm);
    const lead = (at - ctx.currentTime) * 1000;
    s.forEach((slot, i) => {
      this.strum(slot, notes, at + times[i], i === 0);
      this.later(() => { this.now.set(i); if (i === 0) this.chordNow.set(chord % prog.length); }, lead + times[i] * 1000);
    });
    const next = at + barSeconds(p, bpm);
    this.later(() => this.bar(next, chord + 1), (next - ctx.currentTime - AHEAD) * 1000);
  }

  // A plucked string per note, spread a few ms apart in the strum's direction. Up-strums hit the top four
  // strings only; a chuck is a dead click; a bass slot is the root alone, an octave down.
  private strum(slot: Slot, notes: number[], t: number, downbeat: boolean) {
    if (slot.stroke === '-') return;
    const ctx = this.ctx!;
    const strings = slot.stroke === 'B' ? [notes[0] / 2] : slot.stroke === 'U' ? notes.slice(-4).reverse() : [notes[0] / 2, ...notes];
    const level = (slot.accent ? 1.35 : 1) * (slot.stroke === 'U' ? 0.65 : downbeat ? 1.1 : 1);
    const ring = slot.stroke === 'X' ? 0.05 : 0.9;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = slot.stroke === 'X' ? 900 : 2200;
    filter.connect(this.out!);
    strings.forEach((f, k) => {
      const start = t + k * 0.012;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime((0.22 * level) / strings.length, start + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + ring);
      osc.connect(gain).connect(filter);
      osc.start(start);
      osc.stop(start + ring + 0.05);
    });
  }
}
