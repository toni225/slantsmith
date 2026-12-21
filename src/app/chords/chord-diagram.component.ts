import { Component, computed, input } from '@angular/core';
import type { Voicing } from '../../engines/guitar';

// A chord box: six strings (low E on the left), five frets from `base`, finger numbers in the dots,
// x / o over strings not played / open, a bar across for a barre. Decorative to screen readers:
// the caller gives the shape in words.
@Component({
  selector: 'app-chord-diagram',
  template: `
    <svg viewBox="0 0 100 124" aria-hidden="true">
      @if (d().base > 1) { <text class="base" x="2" y="36">{{ d().base }}fr</text> }
      @for (s of strings; track s) {
        <line class="string" [attr.x1]="x(s)" [attr.x2]="x(s)" y1="24" y2="114" />
        @if (d().marks[s]; as m) { <text class="mark" [attr.x]="x(s)" y="17">{{ m }}</text> }
      }
      @for (r of rows; track r) { <line class="fret" x1="18" x2="88" [attr.y1]="24 + r * 18" [attr.y2]="24 + r * 18" /> }
      @if (d().base === 1) { <rect class="nut" x="17" y="21" width="72" height="4" rx="1" /> }
      @if (d().barre; as b) { <rect class="dot" [attr.x]="x(b.from) - 6" [attr.y]="b.y - 6" [attr.width]="x(b.to) - x(b.from) + 12" height="12" rx="6" /> }
      @for (dot of d().dots; track $index) {
        <circle class="dot" [attr.cx]="x(dot.s)" [attr.cy]="dot.y" r="6.5" />
        @if (dot.finger) { <text class="finger" [attr.x]="x(dot.s)" [attr.y]="dot.y + 3">{{ dot.finger }}</text> }
      }
    </svg>
  `,
  styles: `
    :host { display: block; }
    svg { display: block; width: 100%; height: auto; overflow: visible; }
    .string, .fret { stroke: var(--fawn); stroke-width: 1; opacity: 0.7; }
    .nut { fill: var(--chiffon); }
    .dot { fill: var(--chiffon); }
    .finger { fill: var(--mahogany); font-size: 8px; font-weight: 800; text-anchor: middle; font-family: inherit; }
    .mark { fill: var(--fawn); font-size: 9px; font-weight: 700; text-anchor: middle; font-family: inherit; }
    .base { fill: var(--fawn); font-size: 8px; font-weight: 700; font-family: inherit; }
  `,
})
export class ChordDiagramComponent {
  readonly voicing = input.required<Voicing>();
  readonly strings = [0, 1, 2, 3, 4, 5];
  readonly rows = [0, 1, 2, 3, 4, 5];
  x(s: number) { return 22 + s * 12.4; }

  readonly d = computed(() => {
    const v = this.voicing();
    const y = (f: number) => 24 + (f - v.base) * 18 + 9;
    const barre = v.barre ? { ...v.barre, y: y(v.barre.fret) } : undefined;
    return {
      base: v.base,
      marks: v.frets.map((f) => (f < 0 ? '×' : f === 0 ? 'o' : '')),
      // Strings under the barre still show their finger dot only if a different finger frets them higher.
      dots: v.frets.flatMap((f, s) => (f > 0 && !(barre && v.fingers[s] === 1 && f === barre.fret && s > barre.from && s < barre.to) ? [{ s, y: y(f), finger: v.fingers[s] }] : [])),
      barre,
    };
  });
}
