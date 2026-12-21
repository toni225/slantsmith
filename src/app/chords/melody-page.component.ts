import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { TheoryRowsComponent } from './theory-rows.component';
import { DIATONIC, chordFor, scaleNotes } from '../../engines/chords';
import { melodyNotes, melodySteps } from '../../engines/melody';
import { chordsState } from './strum-page.component';
import { DEGREE_FEEL, MELODY_LESSONS, TUNE_GROUPS, type Tune } from './melody';

const STEP = 0.3; // seconds per eighth note, about 100 BPM
const midiHz = (m: number) => 440 * 2 ** ((m - 69) / 12);

@Component({
  selector: 'app-melody-page',
  imports: [NgTemplateOutlet, RouterLink, SectionNavComponent, TabNavComponent, TheoryRowsComponent],
  templateUrl: './melody-page.component.html',
  styleUrl: './melody-page.component.css',
})
export class MelodyPageComponent {
  readonly groups = TUNE_GROUPS;
  readonly lessons = MELODY_LESSONS;
  readonly contents = [['degrees', 'Notes that lean'], ...TUNE_GROUPS.map((g) => [g.id, g.title.split(':')[0]]), ['more', 'More melody theory']];

  // The key comes from the Chords page, so the examples sit over the chords you write with.
  readonly key = chordsState();
  readonly scale = scaleNotes(this.key.root, this.key.mode);
  readonly keyName = `${this.scale[0].name} ${this.key.mode}`;
  readonly feel = DEGREE_FEEL[this.key.mode];
  private readonly base = 60 + this.key.root - (this.key.root > 6 ? 12 : 0); // tonic near middle C

  readonly picked = signal(0); // degree index shown in the card
  readonly playing = signal(''); // id of what is sounding
  readonly lit = signal(-1); // degree index sounding now
  readonly degreeLabel = (i: number) => (this.key.mode === 'minor' && (i === 2 || i === 5 || i === 6) ? 'b' : '') + (i + 1);
  readonly pickedFeel = computed(() => this.feel[this.picked()]);

  private ctx?: AudioContext;
  private out?: GainNode; // one per run, so Stop silences notes already scheduled
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }

  line(t: Tune) {
    return this.key.mode === 'minor' && t.minor ? t.minor : t.notes;
  }

  // Tap a degree: hear it over the home chord, and read what it does.
  degree(i: number) {
    this.picked.set(i);
    this.start('deg');
    const t = this.ctx!.currentTime + 0.05;
    this.chord(1, t, 1.6);
    this.tone(this.base + this.scale[i].semis, t, 1.5, 0.22);
    this.lit.set(i);
    this.timers.push(setTimeout(() => this.stop(), 1700));
  }

  play(t: Tune) {
    if (this.playing() === t.id) return this.stop();
    this.start(t.id);
    const line = this.line(t), t0 = this.ctx!.currentTime + 0.05;
    const bars = melodySteps(line) / 8;
    for (let b = 0; b < bars; b++) this.chord(t.chords?.[b] ?? 1, t0 + b * 8 * STEP, 8 * STEP);
    for (const n of melodyNotes(line, this.scale.map((s) => s.semis))) {
      if (n.semis === null) continue;
      const at = t0 + n.start * STEP;
      this.tone(this.base + n.semis, at, n.steps * STEP * 0.95, 0.22);
      const idx = (((n.degree! - 1) % 7) + 7) % 7;
      this.timers.push(setTimeout(() => this.lit.set(idx), 50 + n.start * STEP * 1000));
    }
    this.timers.push(setTimeout(() => this.stop(), 50 + bars * 8 * STEP * 1000 + 200));
  }

  stop() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.out?.disconnect();
    this.out = undefined;
    this.playing.set('');
    this.lit.set(-1);
  }

  private start(id: string) {
    this.stop();
    this.ctx ??= new AudioContext();
    void this.ctx.resume();
    this.out = this.ctx.createGain();
    this.out.connect(this.ctx.destination);
    this.playing.set(id);
  }

  // The key's chord on that degree, an octave under the melody and quiet, so the tune stays in front.
  private chord(degree: number, t: number, len: number) {
    const c = chordFor(DIATONIC[this.key.mode][degree - 1], this.key.root, this.key.mode);
    const lo = this.base - 12 + ((c.root - this.key.root + 12) % 12);
    c.semitones.forEach((s) => this.tone(lo + s, t, len, 0.07));
  }

  private tone(midi: number, t: number, len: number, peak: number) {
    const ctx = this.ctx!, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = midiHz(midi);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(peak, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(peak * 0.5, t + Math.min(0.3, len));
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(gain).connect(this.out!);
    osc.start(t);
    osc.stop(t + len + 0.05);
  }
}
