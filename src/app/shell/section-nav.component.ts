import { Component, ElementRef, afterNextRender, computed, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

// The pages inside one tab of the main nav: Words (Rhymes, Dictionary, Writing) and Music (Learn, Chords, Shapes, Strumming, Lines, Melody, Theory, Ear, Keys).
const SECTIONS = {
  words: { label: 'Words', pages: [['/rhymes', 'Rhymes'], ['/dictionary', 'Dictionary'], ['/writing', 'Writing']] },
  music: { label: 'Music', pages: [['/chords/learn', 'Learn'], ['/chords', 'Chords'], ['/chords/shapes', 'Shapes'], ['/chords/strumming', 'Strumming'], ['/chords/lines', 'Lines'], ['/chords/melody', 'Melody'], ['/chords/theory', 'Theory'], ['/chords/ear', 'Ear'], ['/chords/keys', 'Keys']] },
};

@Component({
  selector: 'app-section-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav [attr.aria-label]="data().label + ' pages'">
      @for (p of data().pages; track p[0]) {
        <a [routerLink]="p[0]" routerLinkActive="active" [routerLinkActiveOptions]="match" #rla="routerLinkActive" [attr.aria-current]="rla.isActive ? 'page' : null">{{ p[1] }}</a>
      }
    </nav>
  `,
  styles: `
    :host { display: block; padding: 12px 20px 0; }
    :host(.in-header) { padding: 0; }
    nav {
      display: flex;
      gap: 4px;
      padding: 4px;
      border-radius: 14px;
      background: var(--booth-dark);
      overflow-x: auto;
      scrollbar-width: none;
    }
    a {
      flex: 1 0 auto;
      display: grid;
      place-items: center;
      min-width: 44px;
      min-height: 44px;
      padding: 0 10px;
      border-radius: 10px;
      color: var(--fawn);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
    }
    a.active { background: var(--chiffon); color: var(--mahogany); }
    a:focus-visible { outline: 2px solid var(--chiffon); outline-offset: -2px; }
    @media (hover: hover) and (pointer: fine) { a:not(.active):hover { color: var(--chiffon); } }
    @media (min-width: 768px) { :host(:not(.in-header)) { padding: 16px 0 0; } nav { display: inline-flex; max-width: 100%; } a { flex: 0 0 auto; padding: 0 18px; } }
  `,
})
export class SectionNavComponent {
  // The page is current whatever its query says (?lesson=, ?word=).
  readonly match = { paths: 'exact', queryParams: 'ignored', matrixParams: 'ignored', fragment: 'ignored' } as const;
  readonly section = input.required<'words' | 'music'>();
  readonly data = computed(() => SECTIONS[this.section()]);

  constructor() {
    // On a phone the row scrolls sideways: bring the current page into view. routerLinkActive may not have marked the link yet, so find it from the URL; scroll only the row, not the page.
    const host = inject(ElementRef<HTMLElement>), router = inject(Router);
    afterNextRender(() => {
      const i = this.data().pages.findIndex((p) => p[0] === router.url.split(/[?#]/)[0]);
      const nav: HTMLElement | null = host.nativeElement.querySelector('nav'), a = nav?.querySelectorAll('a')[i];
      if (!nav || !a) return;
      const n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
      nav.scrollLeft += r.left - n.left - (n.width - r.width) / 2;
    });
  }
}
