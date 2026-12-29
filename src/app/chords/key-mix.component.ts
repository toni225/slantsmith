import { Component, computed, input, model, output } from '@angular/core';
import { chordFor, keyMix, type Mode } from '../../engines/chords';
import { KEY_MIXES } from './progressions';

// Under the circle of fifths: pick a second key to mix in. The page outlines that key's chords on the circle;
// this shows what the two share, a short taste of it, and a full trip there and back.
@Component({
  selector: 'app-key-mix',
  template: `
    <h2 id="mix-h">Mix in another key</h2>
    <div class="chips" role="group" aria-labelledby="mix-h">
      @for (k of keys(); track $index) {
        <button type="button" [attr.aria-pressed]="picked() === $index" (click)="picked.set(picked() === $index ? -1 : $index)">{{ k.name }}</button>
      }
    </div>
    @if (guest(); as g) {
      <p class="note"><strong>{{ g.where }}.</strong> {{ g.note }}</p>
      <p class="note">
        @if (g.shared.length) { Chords in both keys: <strong>{{ g.shared.join('  ') }}</strong>. Change key on one of these and nobody hears the join. }
        @else { No chords in both keys, so go straight in on its V7. }
      </p>
      <ul>
        @for (e of g.examples; track e.title) {
          <li>
            <h3>{{ e.title }}</h3>
            <p class="chords">{{ e.symbols }}</p>
            <p class="note">{{ e.note }}</p>
            <div class="acts">
              <button type="button" (click)="hear.emit(e.numerals)" [attr.aria-label]="'Hear ' + e.symbols">Hear</button>
              <button type="button" (click)="append.emit(e.numerals)" [attr.aria-label]="'Add ' + e.symbols + ' to your progression'">Add</button>
            </div>
          </li>
        }
      </ul>
    } @else {
      <p class="note">Pick one to outline its chords on the circle and hear how to get there.</p>
    }
  `,
  styles: `
    :host { display: block; margin-top: 20px; }
    h2 { margin: 0; font-size: 15px; font-weight: 800; color: var(--chiffon); }
    h3 { margin: 0; font-size: 14px; font-weight: 700; color: var(--fawn); }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    button { min-height: 44px; padding: 0 14px; border: 1px solid var(--copper); border-radius: 12px; background: transparent; color: var(--chiffon); font: inherit; font-size: 15px; font-weight: 700; cursor: pointer; }
    .chips button { border-radius: 22px; }
    .chips button[aria-pressed='true'] { background: var(--chiffon); border-color: var(--chiffon); color: var(--mahogany); }
    .note { margin: 8px 0 0; font-size: 14px; line-height: 21px; color: var(--fawn); }
    .note strong { color: var(--chiffon); white-space: pre-wrap; }
    ul { margin: 16px 0 0; padding: 0; list-style: none; }
    li { padding: 12px 0; border-top: 1px solid rgba(141, 119, 95, 0.35); }
    .chords { margin: 4px 0 0; font-size: 16px; font-weight: 800; white-space: pre-wrap; }
    li .note { margin-top: 4px; }
    .acts { display: flex; gap: 8px; margin-top: 8px; }
    @media (hover: hover) and (pointer: fine) { button:not([aria-pressed='true']):hover { background: rgba(213, 191, 134, 0.14); } }
  `,
})
export class KeyMixComponent {
  readonly root = input.required<number>();
  readonly mode = input.required<Mode>();
  readonly picked = model(-1); // index into KEY_MIXES for the mode, -1 = none
  readonly hear = output<string[]>();
  readonly append = output<string[]>();

  readonly keys = computed(() => KEY_MIXES[this.mode()].map((k) => {
    const mix = keyMix(k.semis, k.mode, this.mode());
    return { ...k, ...mix, name: `${this.symbol(mix.chords[0]).replace(/m$/, '')} ${k.mode}` };
  }));
  readonly guest = computed(() => {
    const k = this.keys()[this.picked()];
    if (!k) return null;
    const line = (numerals: string[]) => ({ numerals, symbols: numerals.map((n) => this.symbol(n)).join('  ') });
    return {
      ...k,
      shared: k.shared.map((n) => this.symbol(n)),
      examples: [
        { title: 'Just a taste', note: k.dipNote, ...line(k.dip) },
        { title: 'Go there and come back', note: `${this.symbol(k.path[2])} opens the door to ${k.name}. The last three chords bring you home.`, ...line(k.path) },
      ],
    };
  });

  private symbol(n: string) {
    return chordFor(n, this.root(), this.mode()).symbol;
  }
}
