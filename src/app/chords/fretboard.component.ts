import { Component, computed, input } from '@angular/core';
import { NOTE_NAMES, TUNING } from '../../engines/guitar';

// The neck, open strings to fret 12, high E on top (as a player looks down at it). A dot on every
// fret whose note is in `pcs`: the root filled, the rest outlined, a note sounding now ruby.
@Component({
  selector: 'app-fretboard',
  template: `
    <div class="scroll">
      <svg viewBox="0 0 540 150" aria-hidden="true">
        @for (f of inlays; track f) {
          @if (f === 12) {
            <circle class="inlay" [attr.cx]="cx(f)" cy="45" r="4" /><circle class="inlay" [attr.cx]="cx(f)" cy="105" r="4" />
          } @else { <circle class="inlay" [attr.cx]="cx(f)" cy="75" r="4" /> }
        }
        @for (f of frets; track f) { <line class="fret" [class.nut]="f === 0" [attr.x1]="wire(f)" [attr.x2]="wire(f)" y1="12" y2="138" /> }
        @for (s of strings; track s) { <line class="string" x1="20" x2="536" [attr.y1]="sy(s)" [attr.y2]="sy(s)" [style.stroke-width]="0.8 + (5 - s) * 0.3" /> }
        @for (n of dots(); track $index) {
          <circle class="dot" [class.root]="n.root" [class.on]="n.on" [attr.cx]="cx(n.f)" [attr.cy]="sy(n.s)" r="10" />
          <text class="label" [class.root]="n.root" [class.on]="n.on" [attr.x]="cx(n.f)" [attr.y]="sy(n.s) + 3.5">{{ n.name }}</text>
        }
        @for (f of numbered; track f) { <text class="num" [attr.x]="cx(f)" y="150">{{ f }}</text> }
      </svg>
    </div>
  `,
  styles: `
    :host { display: block; }
    .scroll { overflow-x: auto; scrollbar-width: none; }
    svg { display: block; width: 100%; min-width: 580px; /* labels stay legible on a phone; the neck scrolls */ height: auto; }
    .fret { stroke: var(--copper); stroke-width: 1.5; }
    .fret.nut { stroke: var(--chiffon); stroke-width: 4; }
    .string { stroke: var(--fawn); opacity: 0.8; }
    .inlay { fill: var(--copper); opacity: 0.45; }
    .dot { fill: var(--booth-dark); stroke: var(--fawn); stroke-width: 1.5; }
    .dot.root { fill: var(--chiffon); stroke: var(--chiffon); }
    .dot.on { fill: var(--ruby); stroke: var(--ruby); }
    .label { fill: var(--chiffon); font-size: 10px; font-weight: 800; text-anchor: middle; font-family: inherit; }
    .label.root { fill: var(--mahogany); }
    .label.on { fill: #f1f0cc; }
    .num { fill: var(--fawn); font-size: 9px; font-weight: 700; text-anchor: middle; font-family: inherit; }
  `,
})
export class FretboardComponent {
  readonly pcs = input.required<number[]>();
  readonly root = input.required<number>();
  readonly names = input<string[]>(NOTE_NAMES); // spelling for the key
  readonly lit = input<number[]>([]); // MIDI notes sounding now
  readonly strings = [0, 1, 2, 3, 4, 5]; // 0 = high E (top)
  readonly frets = Array.from({ length: 13 }, (_, i) => i);
  readonly inlays = [3, 5, 7, 9, 12];
  readonly numbered = [0, 3, 5, 7, 9, 12];

  wire(f: number) { return f === 0 ? 34 : 34 + f * 41.8; } // fret wire f
  cx(f: number) { return f === 0 ? 20 : 34 + (f - 0.5) * 41.8; } // middle of fret space f; open notes left of the nut
  sy(s: number) { return 20 + s * 22; }

  readonly dots = computed(() => {
    const pcs = new Set(this.pcs()), lit = new Set(this.lit()), names = this.names();
    const out: { s: number; f: number; name: string; root: boolean; on: boolean }[] = [];
    for (let s = 0; s < 6; s++) {
      const open = TUNING[5 - s];
      for (let f = 0; f <= 12; f++) {
        const m = open + f, pc = m % 12;
        if (pcs.has(pc)) out.push({ s, f, name: names[pc], root: pc === this.root(), on: lit.has(m) });
      }
    }
    return out;
  });
}
