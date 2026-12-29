import { Component, ElementRef, computed, effect, inject, input, output, signal } from '@angular/core';
import { BASS_TUNING, NOTE_NAMES, TUNING } from '../../engines/guitar';

export type LearnInstrument = 'guitar' | 'piano' | 'bass';
// 'on' = sounding now, 'mute' = a string not played.
export interface Mark { name: string; kind: 'root' | 'note' | 'on' | 'wrong' | 'mute' }
export interface Tap { id: string; midi: number }
export const PIANO_LOW = 48, PIANO_HIGH = 72;

// An instrument you can tap: the neck (open strings plus five frets, thickest string at the bottom, as
// a player looks down at it) or two octaves of keys. One tab stop; arrow keys move between notes.
// Cell ids are "string-fret" (string 0 = lowest) or the MIDI note on the piano.
@Component({
  selector: 'app-note-pad',
  template: `
    @if (instrument() === 'piano') {
      <div class="keys" role="group" [attr.aria-label]="label()" (keydown)="move($event)">
        @for (k of keys; track k.midi) {
          <button type="button" [class.black]="k.black" [style.left.px]="k.left" [attr.data-id]="k.midi" [attr.data-kind]="marks()[k.midi]?.kind"
            [tabindex]="'' + k.midi === focused() ? 0 : -1" [attr.aria-label]="say('' + k.midi, k.midi, 'Key ' + (k.midi - low + 1) + (k.black ? ', black' : ', white'))"
            (click)="tap('' + k.midi, k.midi)">@if (marks()[k.midi]; as m) { <span class="dot">{{ m.name }}</span> } @else if (k.midi % 12 === 0) { <span class="c">C</span> }</button>
        }
      </div>
    } @else {
      <div class="neck" role="group" [attr.aria-label]="label()" (keydown)="move($event)">
        @for (row of rows(); track row.s) {
          @for (c of row.cells; track c.id) {
            <button type="button" [class.open]="c.f === 0" [class.nut]="c.f === 0 && from() === 1" [style.--gauge.px]="row.gauge" [attr.data-id]="c.id" [attr.data-kind]="marks()[c.id]?.kind"
              [tabindex]="c.id === focused() ? 0 : -1" [attr.aria-label]="say(c.id, c.midi, row.name + (c.f ? ' string, fret ' + c.f : ' string, open'))"
              (click)="tap(c.id, c.midi)">@if (marks()[c.id]; as m) { <span class="dot">{{ m.kind === 'mute' ? '×' : m.name }}</span> } @else if (c.f === 0) { <span class="string-name">{{ row.letter }}</span> }</button>
          }
        }
        @for (f of frets(); track f) { <span class="num" aria-hidden="true">{{ f || 'open' }}</span> }
      </div>
    }
  `,
  styles: `
    :host { display: block; }
    button { position: relative; display: grid; place-items: center; margin: 0; padding: 0; border: 0; font: inherit; cursor: pointer; touch-action: manipulation; }
    button:focus-visible { outline: 2px solid var(--chiffon); outline-offset: -2px; z-index: 3; }

    .neck { display: grid; grid-template-columns: repeat(6, minmax(44px, 1fr)); padding: 4px 4px 0; border-radius: 12px; background: var(--booth-dark); }
    .neck button { height: 44px; border-right: 2px solid var(--copper); background: linear-gradient(var(--fawn), var(--fawn)) center / 100% var(--gauge) no-repeat; }
    .neck button.open { border-right: 1px dashed var(--copper); background: none; }
    .neck button.nut { border-right: 5px solid var(--fawn); }
    .num { padding: 4px 0 6px; color: var(--fawn); font-size: 12px; font-weight: 700; text-align: center; }
    .string-name { color: var(--fawn); font-size: 14px; font-weight: 700; }

    .dot { display: grid; place-items: center; width: 32px; height: 32px; border: 2px solid var(--fawn); border-radius: 50%; background: var(--booth-dark); color: var(--chiffon); font-size: 14px; font-weight: 800; }
    [data-kind='root'] .dot { border-color: var(--chiffon); background: var(--chiffon); color: var(--mahogany); }
    [data-kind='on'] .dot { border-color: var(--ruby); background: var(--ruby); color: #f1f0cc; }
    [data-kind='wrong'] .dot { border-style: dashed; color: var(--fawn); text-decoration: line-through; }
    [data-kind='mute'] .dot { border-color: transparent; background: none; color: var(--fawn); font-size: 18px; }

    /* Piano colours are fixed: keys are ivory and dark in either theme. */
    .keys { position: relative; height: 152px; overflow-x: auto; overflow-y: hidden; border-radius: 12px; scrollbar-width: none; }
    .keys button { position: absolute; top: 0; width: 44px; height: 152px; align-items: end; padding-bottom: 8px; border-right: 1px solid #29080c; background: #f1f0cc; }
    .keys button.black { z-index: 1; width: 30px; height: 92px; border: 0; border-radius: 0 0 5px 5px; background: #29080c; }
    .keys .black .dot { width: 28px; height: 28px; font-size: 12px; }
    .keys .dot { border-color: #3f0d12; background: #f1f0cc; color: #3f0d12; }
    .keys [data-kind='root'] .dot { border-color: #3f0d12; background: #3f0d12; color: #f1f0cc; }
    .keys .black[data-kind='root'] .dot { border-color: #f1f0cc; }
    .keys [data-kind='on'] .dot { border-color: #a71d31; background: #a71d31; color: #f1f0cc; }
    .keys .c { color: #3f0d12; font-size: 13px; font-weight: 700; }
    .keys button:focus-visible { outline-color: #a71d31; }
  `,
})
export class NotePadComponent {
  readonly instrument = input.required<LearnInstrument>();
  readonly marks = input<Record<string, Mark>>({});
  readonly from = input(1); // the first fret after the open strings
  readonly secret = input(false); // a "find the note" task: names are not read out until tapped
  readonly label = input('Tap a note to hear it');
  readonly tapped = output<Tap>();

  readonly low = PIANO_LOW;
  readonly keys = Array.from({ length: PIANO_HIGH - PIANO_LOW + 1 }, (_, i) => {
    const pc = i % 12, black = [1, 3, 6, 8, 10].includes(pc);
    const whites = Math.floor(i / 12) * 7 + [0, 1, 1, 2, 2, 3, 4, 4, 5, 5, 6, 6][pc];
    return { midi: PIANO_LOW + i, black, left: whites * 44 - (black ? 15 : 0) };
  });
  readonly frets = computed(() => [0, 1, 2, 3, 4].reduce((a, i) => [...a, this.from() + i], [0]));
  readonly rows = computed(() => {
    const tuning = this.instrument() === 'bass' ? BASS_TUNING : TUNING;
    return tuning.map((open, s) => ({
      s, letter: NOTE_NAMES[open % 12], gauge: 4 - (s * 3) / (tuning.length - 1),
      name: s === tuning.length - 1 ? `High ${NOTE_NAMES[open % 12]}` : s === 0 ? 'Low E' : NOTE_NAMES[open % 12],
      cells: this.frets().map((f) => ({ id: `${s}-${f}`, f, midi: open + f })),
    })).reverse();
  });

  private readonly at = signal('');
  // The one cell Tab reaches: the last one used, or the first when that is not on this instrument.
  readonly focused = computed(() => {
    const ids = this.instrument() === 'piano' ? this.keys.map((k) => '' + k.midi) : this.rows().flatMap((r) => r.cells.map((c) => c.id));
    return ids.includes(this.at()) ? this.at() : ids[0];
  });

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  constructor() {
    // The piano is wider than a phone: keep the notes being shown in view, moving only the keyboard.
    effect(() => {
      const midis = Object.keys(this.marks()).filter((id) => this.marks()[id].kind !== 'wrong').map(Number);
      if (this.instrument() !== 'piano' || !midis.length) return;
      const first = this.keys.find((k) => k.midi === Math.min(...midis)), last = this.keys.find((k) => k.midi === Math.max(...midis));
      requestAnimationFrame(() => {
        const box = this.host.querySelector('.keys');
        if (!box || !first || !last) return;
        if (first.left < box.scrollLeft) box.scrollLeft = first.left - 8;
        else if (last.left + 44 > box.scrollLeft + box.clientWidth) box.scrollLeft = Math.min(first.left - 8, last.left + 52 - box.clientWidth);
      });
    });
  }

  say(id: string, midi: number, where: string) {
    const m = this.marks()[id];
    const name = m?.kind === 'mute' ? 'not played' : m?.name ?? (this.secret() ? '' : NOTE_NAMES[midi % 12]);
    return where + (name ? `, ${name}` : '') + (m?.kind === 'wrong' ? ', not this one' : '');
  }

  tap(id: string, midi: number) {
    this.at.set(id);
    this.tapped.emit({ id, midi });
  }

  move(e: KeyboardEvent) {
    const [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key] ?? [0, 0];
    if (!dx && !dy) return;
    e.preventDefault();
    let next: string;
    if (this.instrument() === 'piano') next = '' + (Number(this.focused()) + dx + dy);
    else {
      const [s, f] = this.focused().split('-').map(Number), frets = this.frets();
      next = `${s + dy}-${frets[frets.indexOf(f) + dx]}`;
    }
    const el = this.host.querySelector<HTMLElement>(`[data-id="${next}"]`);
    if (!el) return;
    this.at.set(next);
    el.focus();
  }
}
