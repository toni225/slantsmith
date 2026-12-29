import { Component, ElementRef, afterRenderEffect, computed, input, linkedSignal, output, viewChild } from '@angular/core';
import { addBridge, addTension, chordFor, dominantOf, endHome, repeatWithTurn, roleOf, type Mode, type Role } from '../../engines/chords';
import { NEXT, ROLE_NAME, ROLE_NEXT, ROLE_NOTE } from './progressions';

const MAX = 48; // chords; past this the row in the transport is no use to anyone

// Beside the circle: what the progression does (home, away, tension), what could come next, and ways to make it longer.
@Component({
  selector: 'app-build-up',
  template: `
    <h2>Build it up</h2>
    @if (map().length) {
      <div class="map">
        <div class="levels" aria-hidden="true">@for (r of levels; track r) { <span>{{ names[r] }}</span> }</div>
        <ol #row tabindex="0" aria-label="What each chord does">
          @for (c of map(); track $index) {
            <li [class.now]="playing() === $index" [style.grid-row]="levels.indexOf(c.role) + 1" [style.grid-column]="$index + 1">{{ c.symbol }}<span class="sr-only">, {{ names[c.role] }}</span></li>
          }
        </ol>
      </div>
    }

    <h3 id="next-h">{{ map().length ? 'Next chord' : 'First chord' }}</h3>
    <div class="roles" role="group" aria-labelledby="next-h">
      @for (r of roles; track r) {
        <button type="button" [attr.aria-pressed]="role() === r" (click)="role.set(r)">{{ names[r] }}</button>
      }
    </div>
    <p class="note" aria-live="polite">{{ hint() }}</p>
    <ul>
      @for (n of next(); track n.numeral) {
        <li>
          <button type="button" class="line" (click)="add.emit(n.numeral)" [attr.aria-label]="'Add ' + n.symbol + ': ' + n.why">
            <strong>{{ n.symbol }}</strong><span>{{ n.why }}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </li>
      }
    </ul>

    @if (map().length) {
      <h3>Make it longer</h3>
      <ul>
        @for (s of stretch(); track s.label) {
          <li>
            <button type="button" class="line wide" [disabled]="!s.result" (click)="change.emit(s.result!)">
              <strong>{{ s.label }}</strong><span>{{ s.result ? s.note : s.none }}</span>
            </button>
          </li>
        }
      </ul>
    }
    @if (canUndo()) { <button type="button" class="undo" (click)="undo.emit()">Undo last change</button> }
  `,
  styles: `
    :host { display: block; margin-bottom: 32px; }
    h2 { margin: 0; font-size: 17px; font-weight: 800; color: var(--chiffon); }
    h3 { margin: 24px 0 0; font-size: 15px; font-weight: 800; color: var(--chiffon); }
    .map { display: flex; margin-top: 12px; padding: 8px 0 8px 12px; border-radius: 14px; background: var(--booth-dark); }
    .levels, ol { display: grid; grid-template-rows: repeat(3, 36px); align-items: center; }
    .levels { flex: none; padding-right: 12px; font-size: 13px; font-weight: 600; color: var(--fawn); }
    ol { flex: 1; min-width: 0; grid-auto-columns: minmax(52px, max-content); grid-auto-flow: column; justify-content: start; margin: 0; padding: 0 12px 0 0; list-style: none; overflow-x: auto; scrollbar-width: none;
      background: linear-gradient(rgba(141, 119, 95, 0.35) 0 0) 0 36px / 100% 1px no-repeat local, linear-gradient(rgba(141, 119, 95, 0.35) 0 0) 0 72px / 100% 1px no-repeat local; }
    ol li { margin: 0 2px; padding: 0 8px; border: 1px solid var(--copper); border-radius: 8px; font-size: 14px; line-height: 26px; font-weight: 700; text-align: center; color: var(--chiffon); }
    ol li.now { background: var(--ruby); border-color: var(--ruby); color: #f1f0cc; }
    .roles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin-top: 8px; padding: 4px; border-radius: 14px; background: var(--booth-dark); }
    button { min-height: 44px; border: 0; border-radius: 10px; background: transparent; color: var(--fawn); font: inherit; font-size: 15px; font-weight: 700; cursor: pointer; }
    .roles button[aria-pressed='true'] { background: var(--chiffon); color: var(--mahogany); }
    .note { margin: 8px 0 0; font-size: 14px; line-height: 21px; color: var(--fawn); }
    ul { margin: 8px 0 0; padding: 0; list-style: none; }
    ul li { border-bottom: 1px solid rgba(141, 119, 95, 0.35); }
    .line { display: grid; grid-template-columns: 76px 1fr auto; align-items: center; gap: 12px; width: 100%; min-height: 48px; padding: 6px 4px; border-radius: 0; text-align: left; }
    .line strong { font-size: 16px; font-weight: 800; color: var(--chiffon); }
    .line span { font-size: 14px; line-height: 20px; font-weight: 500; }
    .wide { grid-template-columns: 1fr; gap: 2px; padding: 10px 4px; }
    .wide strong { font-size: 15px; }
    .line:disabled { cursor: default; }
    .line:disabled strong { color: var(--fawn); font-weight: 600; }
    .undo { margin-top: 12px; padding: 0 16px; border: 1px solid var(--copper); border-radius: 12px; color: var(--chiffon); }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    @media (hover: hover) and (pointer: fine) { button:not(:disabled):not([aria-pressed='true']):hover { background: rgba(213, 191, 134, 0.14); } }
  `,
})
export class BuildUpComponent {
  readonly root = input.required<number>();
  readonly mode = input.required<Mode>();
  readonly progression = input.required<string[]>();
  readonly playing = input(-1);
  readonly canUndo = input(false);
  readonly add = output<string>();
  readonly change = output<string[]>();
  readonly undo = output<void>();

  readonly names = ROLE_NAME;
  readonly roles: Role[] = ['home', 'away', 'tension'];
  readonly levels: Role[] = ['tension', 'away', 'home']; // tension on top: the higher the chord, the harder it pulls

  // I7 rests on its own, but right before IV it is IV's pull.
  readonly map = computed(() => this.progression().map((n, i, p) => ({
    symbol: this.symbol(n),
    role: p[i + 1] && n === dominantOf(p[i + 1], this.mode()) ? 'tension' as Role : roleOf(n, this.mode()),
  })));
  readonly last = computed(() => this.map().at(-1));
  // Opens on what usually follows the last chord; a tap picks another until the progression changes.
  readonly role = linkedSignal<Role>(() => { const l = this.last(); return l ? ROLE_NEXT[l.role] : 'home'; });
  readonly hint = computed(() => {
    const l = this.last();
    const usual = l && ROLE_NEXT[l.role] === this.role() ? ` The usual move after ${l.symbol}.` : '';
    return ROLE_NOTE[this.role()] + usual;
  });
  readonly next = computed(() => NEXT[this.mode()][this.role()].map((n) => ({ ...n, symbol: this.symbol(n.numeral) })));

  readonly stretch = computed(() => {
    const [p, m] = [this.progression(), this.mode()];
    if (!p.length) return [];
    const fit = (r: string[] | null) => (r && r.length <= MAX ? r : null);
    const full = `Your progression is already ${p.length} chords long.`;
    const pulled = addTension(p, m);
    return [
      { label: 'Play it twice, new ending', note: 'The second time ends on tension, so it leads on.', result: fit(repeatWithTurn(p, m)), none: full },
      { label: 'Add tension inside', note: 'Puts a V7 in front of the next chord that can take one.', result: fit(pulled), none: pulled ? full : 'No chord here needs more pull.' },
      { label: 'Add a bridge', note: 'Four new chords that start somewhere else.', result: fit(addBridge(p, m)), none: full },
      { label: 'End at home', note: 'Finishes with tension, then rest.', result: fit(endHome(p, m)), none: full },
    ];
  });

  private readonly row = viewChild<ElementRef<HTMLElement>>('row');

  constructor() {
    // Keep the chord playing, or else the newest one, in view.
    afterRenderEffect(() => {
      const el = this.row()?.nativeElement;
      const li = el?.children[this.playing() >= 0 ? this.playing() : this.map().length - 1] as HTMLElement | undefined;
      if (el && li) el.scrollLeft += li.getBoundingClientRect().right - el.getBoundingClientRect().right + 60;
    });
  }

  private symbol(n: string) {
    return chordFor(n, this.root(), this.mode()).symbol;
  }
}
