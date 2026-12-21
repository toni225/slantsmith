import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { TheoryRowsComponent } from './theory-rows.component';
import { question, type Question, type Quiz } from '../../engines/ear';
import { EAR_LESSONS, PRACTICE_LESSONS, QUIZZES } from './practice';

const STEP = 0.7; // seconds per step of a question
const midiHz = (m: number) => 440 * 2 ** ((m - 69) / 12);

@Component({
  selector: 'app-ear-page',
  imports: [SectionNavComponent, TabNavComponent, TheoryRowsComponent],
  templateUrl: './ear-page.component.html',
  styleUrls: ['./reading-page.css', './ear-page.component.css'],
})
export class EarPageComponent {
  readonly quizzes = QUIZZES;
  readonly ear = EAR_LESSONS;
  readonly practice = PRACTICE_LESSONS;

  readonly quiz = signal<Quiz>('quality');
  readonly info = computed(() => QUIZZES.find((q) => q.id === this.quiz())!);
  readonly q = signal<Question>(question('quality'));
  readonly guess = signal(''); // the answer tapped, '' until then
  readonly right = signal(0);
  readonly asked = signal(0);
  readonly streak = signal(0);
  readonly playing = signal(false);

  private ctx?: AudioContext;
  private out?: GainNode;
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
  }

  setQuiz(id: Quiz) {
    if (id === this.quiz()) return;
    this.quiz.set(id);
    this.right.set(0);
    this.asked.set(0);
    this.streak.set(0);
    this.next(false);
  }

  next(play = true) {
    this.guess.set('');
    this.q.set(question(this.quiz()));
    if (play) this.play();
  }

  answer(choice: string) {
    if (this.guess()) return;
    this.guess.set(choice);
    this.asked.update((n) => n + 1);
    if (choice === this.q().answer) {
      this.right.update((n) => n + 1);
      this.streak.update((n) => n + 1);
    } else {
      this.streak.set(0);
    }
  }

  play() {
    this.stop();
    this.ctx ??= new AudioContext();
    void this.ctx.resume();
    this.out = this.ctx.createGain();
    this.out.connect(this.ctx.destination);
    const t0 = this.ctx.currentTime + 0.05, steps = this.q().play;
    steps.forEach((notes, i) => notes.forEach((m) => this.tone(m, t0 + i * STEP, STEP * 1.3, notes.length)));
    this.playing.set(true);
    this.timer = setTimeout(() => this.playing.set(false), steps.length * STEP * 1000 + 300);
  }

  stop() {
    clearTimeout(this.timer);
    this.out?.disconnect();
    this.out = undefined;
    this.playing.set(false);
  }

  private tone(midi: number, t: number, len: number, voices: number) {
    const ctx = this.ctx!, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = midiHz(midi);
    const peak = 0.3 / Math.max(1.5, voices);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(peak, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(gain).connect(this.out!);
    osc.start(t);
    osc.stop(t + len + 0.05);
  }
}
