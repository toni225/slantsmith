import { Component, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';

// Five places: Words and Music each hold several pages (with their own sub-nav, app-section-nav) and
// reopen the page last used there. A bottom bar on phone and tablet, a side rail on desktop.
const TABS: Tab[] = [
  { link: '/songs', label: 'Songs', match: ['/songs'] },
  { link: '/rhymes', label: 'Words', remember: true, match: ['/rhymes', '/dictionary', '/writing'] },
  { link: '/chords', label: 'Music', remember: true, match: ['/chords'] },
  { link: '/mix', label: 'Mix help', match: ['/mix'] },
  { link: '/settings', label: 'Settings', match: ['/settings'] },
];

type Tab = { link: string; label: string; match: string[]; remember?: boolean };
const KEY = 'slantsmith.lastPage.';

@Component({
  selector: 'app-tab-nav',
  imports: [RouterLink],
  templateUrl: './tab-nav.component.html',
  styleUrl: './tab-nav.component.css',
})
export class TabNavComponent {
  readonly tabs = TABS;
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map(() => this.router.url)),
    { initialValue: this.router.url },
  );

  constructor() {
    effect(() => {
      const t = TABS.find((t) => t.remember && this.active(t));
      if (t) localStorage.setItem(KEY + t.label, this.path());
    });
  }

  private path() { return this.url().split(/[?#]/)[0]; }

  active(t: Tab) {
    const path = this.path();
    return t.match.some((m) => path === m || path.startsWith(m + '/'));
  }

  // Where the tab goes: Words and Music reopen their last page, if it still belongs to them.
  href(t: Tab) {
    this.url(); // re-read after each navigation
    const last = t.remember ? localStorage.getItem(KEY + t.label) : null;
    return last && t.match.some((m) => last === m || last.startsWith(m + '/')) ? last : t.link;
  }
}
