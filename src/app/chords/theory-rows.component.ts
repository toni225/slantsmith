import { Component, computed, input } from '@angular/core';
import type { Lesson } from './lessons';

// A heading and a list of disclosure rows, one short lesson each. Shared by the music pages so the
// theory reads the same everywhere (and each page's own stylesheet stays inside its budget).
@Component({
  selector: 'app-theory-rows',
  template: `
    <h2 [id]="id()">{{ heading() }}</h2>
    <ul [attr.aria-labelledby]="id()">
      @for (r of rows(); track r.title) {
        <li>
          <details>
            <summary>
              <span class="title">{{ r.title }}</span>
              <svg class="chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
            </summary>
            @for (p of r.text; track $index) { <p>{{ p }}</p> }
          </details>
        </li>
      }
    </ul>
  `,
  styles: `
    :host { display: block; margin-top: 32px; }
    h2 { margin: 0; font-size: 17px; font-weight: 800; color: var(--chiffon); }
    ul { margin: 8px 0 0; padding: 0; list-style: none; }
    li { border-bottom: 1px solid rgba(141, 119, 95, 0.35); }
    summary { display: flex; align-items: center; gap: 12px; min-height: 52px; color: var(--chiffon); cursor: pointer; list-style: none; }
    summary::-webkit-details-marker { display: none; }
    .title { flex: 1; font-size: 15px; font-weight: 700; }
    .chevron { flex-shrink: 0; color: var(--fawn); transition: transform 0.15s ease-out; }
    details[open] .chevron { transform: rotate(90deg); }
    p { margin: 0 0 12px; color: var(--fawn); line-height: 1.6; text-wrap: pretty; }
    details[open] { padding-bottom: 4px; }
    @media (hover: hover) and (pointer: fine) { summary:hover .title { color: var(--fawn); } }
    @media (prefers-reduced-motion: reduce) { .chevron { transition: none; } }
  `,
})
export class TheoryRowsComponent {
  readonly heading = input.required<string>();
  readonly id = computed(() => this.heading().toLowerCase().replace(/\W+/g, "-"));
  readonly rows = input.required<readonly Lesson[]>();
}
