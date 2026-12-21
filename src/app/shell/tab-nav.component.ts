import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';

// Five places, not six: Rhymes and Dictionary share Words; Chords, Strumming, Lines and Theory share Music
// (each section has its own sub-nav, app-section-nav). A bottom bar on phone and tablet, a side rail on desktop.
const TABS = [
  { link: '/songs', label: 'Songs', match: ['/songs'] },
  { link: '/rhymes', label: 'Words', match: ['/rhymes', '/dictionary', '/writing'] },
  { link: '/chords', label: 'Music', match: ['/chords'] },
  { link: '/mix', label: 'Mix help', match: ['/mix'] },
  { link: '/settings', label: 'Settings', match: ['/settings'] },
];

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

  active(t: (typeof TABS)[number]) {
    const path = this.url().split(/[?#]/)[0];
    return t.match.some((m) => path === m || path.startsWith(m + '/'));
  }
}
