import { Component, DestroyRef, ElementRef, computed, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { NotePadComponent, PIANO_HIGH, PIANO_LOW, type LearnInstrument, type Mark, type Tap } from './note-pad.component';
import { LEARN_LESSONS, LEVELS, type LearnLesson, type LessonExample, type Sound, type Task } from './learn';
import { BASS_TUNING, NOTE_NAMES, QUALITIES, TUNING, voicingNotes, voicings } from '../../engines/guitar';
import { fit, notePc, parseChord, parseNotes, place, pluck } from '../../engines/learn';
import { spelling } from '../../engines/chords';

const KEY = 'slantsmith.learn';
const INSTRUMENTS: { id: LearnInstrument; name: string }[] = [
  { id: 'guitar', name: 'Acoustic guitar' }, { id: 'piano', name: 'Piano' }, { id: 'bass', name: 'Bass' },
];

function saved(): { instrument: LearnInstrument; done: string[] } {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return {
      instrument: INSTRUMENTS.find((i) => i.id === s.instrument)?.id ?? 'guitar',
      done: Array.isArray(s.done) ? s.done.filter((id: unknown) => LEARN_LESSONS.some((l) => l.id === id)) : [],
    };
  } catch {
    return { instrument: 'guitar', done: [] };
  }
}

// One step of an example on one instrument: what sounds, what sits quietly behind it, and what the pad shows.
interface Frame { play: number[]; behind: number[]; marks: Record<string, Mark>; lit: string[]; from: number; label: string }

// Chord notes spelled the way the chord is normally written: C7 has a Bb, E7 a G#.
function chordNames(root: string, pc: number, quality: string): string[] {
  if (root[1] === 'b' || quality.startsWith('dim')) return spelling(5, 'major'); // flats: Db7 has an Ab, C#dim7 a Bb
  const minor = /^m(?!aj)/.test(quality), dominant = /^(7|9|13)/.test(quality);
  return dominant ? spelling((pc + 5) % 12, 'major') : spelling(pc, minor ? 'minor' : 'major');
}

function chordFrame(symbol: string, inst: LearnInstrument): Frame {
  const { root, pc, quality } = parseChord(symbol), names = [...chordNames(root, pc, quality)];
  names[pc] = root;
  const marks: Record<string, Mark> = {};
  const mark = (id: string, midi: number) => { marks[id] = { name: names[midi % 12], kind: midi % 12 === pc ? 'root' : 'note' }; };
  // Stacked in thirds above the root; 9ths and 13ths are written below it in QUALITIES, so they go up an octave.
  let last = -1;
  const stacked = QUALITIES.find((q) => q.id === quality)!.intervals.map((i) => 48 + pc + (last = i > last ? i : i + 12));
  if (inst === 'guitar') {
    const v = voicings(pc, quality)[0];
    v.frets.forEach((f, s) => { if (f >= 0) mark(`${s}-${f}`, TUNING[s] + f); else marks[`${s}-0`] = { name: '', kind: 'mute' }; });
    return { play: voicingNotes(v), behind: [], marks, lit: [], from: Math.max(...v.frets) > 5 ? v.base : 1, label: symbol };
  }
  if (inst === 'bass') {
    const low = 28 + ((pc + 8) % 12), [{ s, f }] = place([low], BASS_TUNING)!; // the root, E1 to D#2
    mark(`${s}-${f}`, low);
    return { play: [low], behind: stacked, marks, lit: [], from: 1, label: symbol };
  }
  const play = stacked.map((n) => (n > PIANO_HIGH ? n - 12 : n));
  play.forEach((n) => mark('' + n, n));
  return { play, behind: [], marks, lit: [], from: 1, label: symbol };
}

function frames(x: Sound, inst: LearnInstrument): Frame[] {
  if (x.chords) return x.chords.split(' ').map((c) => chordFrame(c, inst));
  const steps = parseNotes(x.notes!), tuning = inst === 'bass' ? BASS_TUNING : TUNING;
  const played = steps.map((st) => (inst === 'bass' ? st.slice(0, 1) : st)); // a bass takes the lowest note, the rest sound behind it
  const [low, high] = inst === 'piano' ? [PIANO_LOW, PIANO_HIGH] : [tuning[0], tuning[tuning.length - 1] + 5];
  const shift = fit(played.flat().map((n) => n.midi), low, high) ?? 0;
  const root = notePc(x.root ?? steps[0][0].name);
  const stacks = played.some((st) => st.length > 1);
  const all: Record<string, Mark> = {};
  const out = played.map((st, i): Frame => {
    const midis = st.map((n) => n.midi + shift);
    const ids = inst === 'piano' ? midis.map(String) : place(midis, tuning)!.map((p) => `${p.s}-${p.f}`);
    const marks = Object.fromEntries(ids.map((id, k): [string, Mark] => [id, { name: st[k].name, kind: midis[k] % 12 === root ? 'root' : 'note' }]));
    Object.assign(all, marks);
    return { play: midis, behind: steps[i].slice(st.length).map((n) => n.midi), marks, lit: ids, from: 1, label: steps[i].map((n) => n.name).join(' ') };
  });
  // A tune shows all its notes with the sounding one lit; a run of chords shows one chord at a time.
  return stacks && out.every((f) => f.play.length !== 1) ? out.map((f) => ({ ...f, lit: [] })) : out.map((f) => ({ ...f, marks: all }));
}

@Component({
  selector: 'app-learn-page',
  imports: [RouterLink, NotePadComponent, SectionNavComponent, TabNavComponent],
  templateUrl: './learn-page.component.html',
  styleUrls: ['./reading-page.css', './learn-page.component.css'],
})
export class LearnPageComponent {
  readonly instruments = INSTRUMENTS;
  readonly total = LEARN_LESSONS.length;
  private readonly start = saved();
  readonly instrument = signal<LearnInstrument>(this.start.instrument);
  readonly done = signal<string[]>(this.start.done);

  private readonly param = toSignal(inject(ActivatedRoute).queryParamMap.pipe(map((p) => p.get('lesson'))));
  readonly nextUp = computed(() => LEARN_LESSONS.find((l) => !this.done().includes(l.id)) ?? LEARN_LESSONS[0]);
  readonly open = computed(() => LEARN_LESSONS.some((l) => l.id === this.param())); // a phone shows the list or the lesson, not both
  // Without ?lesson= a wide screen shows the next lesson, fixed on arrival so finishing it doesn't swap the page.
  private readonly landed = this.nextUp();
  readonly lesson = computed(() => LEARN_LESSONS.find((l) => l.id === this.param()) ?? this.landed);
  readonly index = computed(() => LEARN_LESSONS.indexOf(this.lesson()));
  readonly following = computed<LearnLesson | undefined>(() => LEARN_LESSONS[this.index() + 1]);
  readonly levels = computed(() => LEVELS.map((v) => {
    const lessons = LEARN_LESSONS.filter((l) => l.level === v.name).map((l) => ({ id: l.id, title: l.title, n: LEARN_LESSONS.indexOf(l) + 1, done: this.done().includes(l.id) }));
    return { ...v, lessons, count: lessons.filter((l) => l.done).length };
  }));

  // What the lesson's instrument shows: an example, a step of it while it plays, or a note just tapped.
  readonly example = signal<LessonExample>(this.lesson().examples[0]);
  readonly playing = signal<Sound | undefined>(undefined);
  readonly step = signal(-1);
  private readonly poked = signal<{ id: string; name: string } | undefined>(undefined);
  private readonly frames = computed(() => frames(this.example(), this.instrument()));
  private readonly frame = computed(() => this.frames()[this.playing() === this.example() ? Math.max(0, this.step()) : 0]);
  readonly from = computed(() => this.frame().from);
  readonly marks = computed(() => {
    const f = this.frame(), poked = this.poked(), out = { ...f.marks };
    if (this.playing() === this.example() && this.step() >= 0) for (const id of f.lit) out[id] = { ...out[id], kind: 'on' };
    if (poked) out[poked.id] = { name: poked.name, kind: 'on' };
    return out;
  });
  readonly caption = computed(() => {
    if (this.poked()) return this.poked()!.name;
    if (this.example().chords || this.playing() === this.example()) return this.frame().label;
    return [...new Set(this.frames().flatMap((f) => f.label.split(' ')).filter(Boolean))].join(' ');
  });

  // The questions, one at a time.
  readonly at = signal(0);
  readonly solved = signal(false);
  readonly tried = signal<string[]>([]); // wrong options picked
  readonly found = signal<Record<string, Mark>>({}); // notes tapped in a "find the note" task
  readonly feedback = signal('');
  readonly task = computed<Task>(() => this.lesson().tasks[this.at()]);
  readonly options = computed(() => {
    const o = [...(this.task().options ?? [])];
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return o;
  });
  readonly wanted = computed(() => (this.task().tap ?? '').split(' ').filter(Boolean).map((name) => ({ name, pc: notePc(name) })));
  readonly foundCount = computed(() => new Set(Object.values(this.found()).filter((m) => m.kind !== 'wrong').map((m) => m.name)).size);
  readonly last = computed(() => this.at() === this.lesson().tasks.length - 1);
  readonly finished = computed(() => this.last() && this.solved());

  private readonly page = viewChild.required<ElementRef<HTMLElement>>('page');
  private readonly title = viewChild.required<ElementRef<HTMLElement>>('title');
  private readonly ask = viewChild.required<ElementRef<HTMLElement>>('ask');
  private ctx?: AudioContext;
  private out?: GainNode; // one per run, so stopping silences notes already scheduled
  private timers: ReturnType<typeof setTimeout>[] = [];
  private readonly strings = new Map<number, AudioBuffer>();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stop());
    effect(() => localStorage.setItem(KEY, JSON.stringify({ instrument: this.instrument(), done: this.done() })));
    let first = true;
    effect(() => {
      const l = this.lesson();
      untracked(() => { this.stop(); this.example.set(l.examples[0]); this.reset(0); });
      if (!first) requestAnimationFrame(() => { this.page().nativeElement.scrollTop = 0; this.title().nativeElement.focus({ preventScroll: true }); });
      first = false;
    });
  }

  setInstrument(i: LearnInstrument) {
    this.stop();
    this.instrument.set(i);
    this.found.set({}); // the cells are other notes on another instrument
  }

  levelOpen(name: string) { return this.lesson().level === name; }
  instrumentName() { return INSTRUMENTS.find((i) => i.id === this.instrument())!.name; }

  hear(x: LessonExample) {
    const again = this.playing() === x;
    this.example.set(x);
    if (again) this.stop(); else this.run(x);
  }

  poke(t: Tap) {
    this.stop();
    const names = Object.values(this.frame().marks).map((m) => m.name).filter(Boolean);
    this.poked.set({ id: t.id, name: names.find((n) => notePc(n) === t.midi % 12) ?? NOTE_NAMES[t.midi % 12] });
    this.sound([t.midi]);
    this.timers.push(setTimeout(() => this.poked.set(undefined), 900));
  }

  // --- questions ---
  private reset(i: number) {
    this.at.set(i);
    this.solved.set(false);
    this.tried.set([]);
    this.found.set({});
    this.feedback.set('');
  }

  nextTask() {
    this.stop();
    this.reset(this.at() + 1);
    this.ask().nativeElement.focus({ preventScroll: true }); // the button just pressed is gone
  }

  hearTask() {
    if (this.playing() === this.task()) this.stop(); else this.run(this.task());
  }

  choose(o: string) {
    if (this.solved() || this.tried().includes(o)) return;
    if (o === this.task().options![0]) this.solve();
    else { this.tried.update((t) => [...t, o]); this.feedback.set('Not that one. Try again.'); }
  }

  find(t: Tap) {
    this.stop();
    this.sound([t.midi]);
    if (this.solved()) return;
    const hit = this.wanted().find((w) => w.pc === t.midi % 12), name = hit?.name ?? NOTE_NAMES[t.midi % 12];
    this.found.update((f) => ({ ...f, [t.id]: { name, kind: hit ? 'root' : 'wrong' } }));
    if (this.foundCount() === this.wanted().length) this.solve();
    else this.feedback.set(hit ? `Yes, ${name}. ${this.wanted().length - this.foundCount()} to go.` : `That is ${name}. Try again.`);
  }

  private solve() {
    this.solved.set(true);
    this.feedback.set('');
    const id = this.lesson().id;
    if (this.last() && !this.done().includes(id)) this.done.update((d) => [...d, id]);
  }

  // --- sound ---
  private run(x: Sound) {
    this.stop();
    const all = x === this.example() ? this.frames() : frames(x, this.instrument()), len = x.len ?? 1;
    const t0 = this.begin();
    this.playing.set(x);
    this.step.set(-1);
    all.forEach((f, i) => {
      this.notes(f, t0 + i * len, len);
      this.timers.push(setTimeout(() => this.step.set(i), 50 + i * len * 1000));
    });
    this.timers.push(setTimeout(() => this.stop(), all.length * len * 1000 + 900));
  }

  private sound(midis: number[]) {
    this.notes({ play: midis, behind: [] }, this.begin(), 1);
  }

  private begin() {
    this.ctx ??= new AudioContext();
    void this.ctx.resume();
    this.out = this.ctx.createGain();
    this.out.connect(this.ctx.destination);
    return this.ctx.currentTime + 0.05;
  }

  stop() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.out?.disconnect();
    this.out = undefined;
    this.playing.set(undefined);
    this.step.set(-1);
    this.poked.set(undefined);
  }

  private notes(f: Pick<Frame, 'play' | 'behind'>, t: number, len: number) {
    const loud = 0.55 / Math.sqrt(Math.max(1, f.play.length));
    f.play.forEach((m, i) => (this.instrument() === 'piano' ? this.key(m, t, len, loud) : this.string(m, t + (f.play.length > 1 ? i * 0.022 : 0), len, loud)));
    f.behind.forEach((m) => this.key(m, t, len, 0.07));
  }

  // A plucked string, let ring a little past the next note.
  private string(midi: number, t: number, len: number, peak: number) {
    const ctx = this.ctx!, src = ctx.createBufferSource(), gain = ctx.createGain();
    let buf = this.strings.get(midi);
    if (!buf) {
      const wave = pluck(midi, ctx.sampleRate);
      buf = ctx.createBuffer(1, wave.length, ctx.sampleRate);
      buf.copyToChannel(wave, 0);
      this.strings.set(midi, buf);
    }
    src.buffer = buf;
    gain.gain.setValueAtTime(peak, t);
    gain.gain.setTargetAtTime(0, t + len * 1.1, 0.08);
    src.connect(gain).connect(this.out!);
    src.start(t);
    src.stop(t + len * 1.1 + 0.6);
  }

  // A soft key: a triangle with a quieter octave above.
  private key(midi: number, t: number, len: number, peak: number) {
    const ctx = this.ctx!;
    for (const [mult, level] of [[1, 1], [2, 0.25]]) {
      const osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = 440 * 2 ** ((midi - 69) / 12) * mult;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(peak * level, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + len * 1.3 + 0.3);
      osc.connect(gain).connect(this.out!);
      osc.start(t);
      osc.stop(t + len * 1.3 + 0.35);
    }
  }
}
