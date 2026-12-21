import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TabNavComponent } from '../shell/tab-nav.component';
import { SectionNavComponent } from '../shell/section-nav.component';
import { TheoryRowsComponent } from '../chords/theory-rows.component';
import { SongStorageService } from '../songs/song-storage.service';
import { newSong } from '../songs/song.model';
import { ARRANGE_LESSONS, BEAT_LESSONS, CRAFT_LESSONS, FORMS, PARTS, RHYME_TYPES, SCHEMES } from './writing';

@Component({
  selector: 'app-writing-page',
  imports: [RouterLink, SectionNavComponent, TabNavComponent, TheoryRowsComponent],
  templateUrl: './writing-page.component.html',
  styleUrls: ['../chords/reading-page.css', './writing-page.component.css'],
})
export class WritingPageComponent {
  private readonly storage = inject(SongStorageService);
  private readonly router = inject(Router);
  readonly forms = FORMS;
  readonly parts = PARTS;
  readonly rhymeTypes = RHYME_TYPES;
  readonly schemes = SCHEMES;
  readonly craft = CRAFT_LESSONS;
  readonly beat = BEAT_LESSONS;
  readonly arrange = ARRANGE_LESSONS;
  readonly contents = [['forms', 'Song forms'], ['parts', 'Parts of a song'], ['rhyme', 'Rhyme'], ['lyric-craft', 'Lyric craft'], ['words-on-the-beat', 'Words on the beat'], ['arrangement-and-dynamics', 'Arrangement']];

  readonly formId = signal(FORMS[0].id);
  readonly form = computed(() => FORMS.find((f) => f.id === this.formId())!);
  readonly bars = computed(() => this.form().parts.reduce((n, p) => n + p.bars, 0));
  // 4 beats a bar at 90 BPM, a middle tempo; the real length depends on the song.
  readonly length = computed(() => {
    const s = Math.round((this.bars() * 4 * 60) / 90);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  });

  readonly short = (name: string) => name.split(' ').map((w) => w[0]).join(''); // Verse 1 -> V1, Chorus -> C

  jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
  }

  async start() {
    const song = newSong();
    song.title = `Untitled song (${this.form().name.toLowerCase()})`;
    song.sections = this.form().parts.map((p) => ({ id: crypto.randomUUID(), name: p.name, text: '' }));
    await this.storage.save(song);
    this.router.navigate(['/songs', song.id]);
  }
}
