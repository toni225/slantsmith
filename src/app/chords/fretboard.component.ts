import { Component, computed, input } from '@angular/core';
import { NOTE_NAMES, TUNING } from '../../engines/guitar';

// The neck, open strings to fret 12, highest string on top (as a player looks down at it). Guitar by
// default; pass `tuning` (low to high, MIDI) for a bass. A dot on every
// fret whose note is in `pcs`: the root filled, the rest outlined, a note sounding now ruby.
@Component({
  selector: 'app-fretboard',
  template: `
    <div class="scroll">
      <svg [attr.viewBox]="'0 0 540 ' + (bottom() + 12)" aria-hidden="true">
        @for (f of inlays; track f) {
          @if (f === 12) {
            <circle class="inlay" [attr.cx]="cx(f)" [attr.cy]="mid() - spread()" r="4" /><circle class="inlay" [attr.cx]="cx(f)" [attr.cy]="mid() + spread()" r="4" />
          } @else { <circle class="inlay" [attr.cx]="cx(f)" [attr.cy]="mid()" r="4" /> }
        }
        @for (f of frets; track f) { <line class="fret" [class.nut]="f === 0" [attr.x1]="wire(f)" [attr.x2]="wire(f)" y1="12" [attr.y2]="sy(strings().length - 1) + 8" /> }
        @for (s of strings(); track s) { <line class="string" x1="20" x2="536" [attr.y1]="sy(s)" [attr.y2]="sy(s)" [style.stroke-width]="0.8 + (strings().length - 1 - s) * 0.3" /> }
        @for (n of dots(); track $index) {
          <circle class="dot" [class.root]="n.root" [class.on]="n.on" [attr.cx]="cx(n.f)" [attr.cy]="sy(n.s)" r="10" />
          <text class="label" [class.root]="n.root" [class.on]="n.on" [attr.x]="cx(n.f)" [attr.y]="sy(n.s) + 3.5">{{ n.name }}</text>
        }
        @for (f of numbered; track f) { <text class="num" [attr.x]="cx(f)" [attr.y]="bottom()">{{ f }}</text> }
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
  readonly tuning = input<number[]>(TUNING); // open strings, low to high
  readonly strings = computed(() => this.tuning().map((_, i) => i)); // 0 = highest string (top)
  readonly mid = computed(() => (this.sy(0) + this.sy(this.strings().length - 1)) / 2);
  readonly spread = computed(() => (this.sy(this.strings().length - 1) - this.sy(0)) / 4); // the 12th fret's two dots
  readonly bottom = computed(() => this.sy(this.strings().length - 1) + 20); // fret numbers
  readonly frets = Array.from({ length: 13 }, (_, i) => i);
  readonly inlays = [3, 5, 7, 9, 12];
  readonly numbered = [0, 3, 5, 7, 9, 12];

  wire(f: number) { return f === 0 ? 34 : 34 + f * 41.8; } // fret wire f
  cx(f: number) { return f === 0 ? 20 : 34 + (f - 0.5) * 41.8; } // middle of fret space f; open notes left of the nut
  sy(s: number) { return 20 + s * 22; }

  readonly dots = computed(() => {
    const pcs = new Set(this.pcs()), lit = new Set(this.lit()), names = this.names();
    const out: { s: number; f: number; name: string; root: boolean; on: boolean }[] = [];
    const tuning = this.tuning();
    for (let s = 0; s < tuning.length; s++) {
      const open = tuning[tuning.length - 1 - s];
      for (let f = 0; f <= 12; f++) {
        const m = open + f, pc = m % 12;
        if (pcs.has(pc)) out.push({ s, f, name: names[pc], root: pc === this.root(), on: lit.has(m) });
      }
    }
    return out;
  });
}
