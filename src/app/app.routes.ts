import { Routes } from '@angular/router';
import { ChordsPageComponent } from './chords/chords-page.component';
import { DictionaryPageComponent } from './dictionary/dictionary-page.component';
import { MixPageComponent } from './mix/mix-page.component';
import { RhymePageComponent } from './rhyme/rhyme-page.component';
import { SettingsPageComponent } from './settings/settings-page.component';
import { SongEditorComponent } from './songs/song-editor.component';
import { SongsListComponent } from './songs/songs-list.component';
import { TakesListComponent } from './songs/takes-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'songs', pathMatch: 'full' },
  { path: 'songs', component: SongsListComponent },
  { path: 'songs/:id', component: SongEditorComponent },
  { path: 'songs/:id/takes', component: TakesListComponent },
  { path: 'rhymes', component: RhymePageComponent },
  { path: 'dictionary', component: DictionaryPageComponent },
  { path: 'chords', component: ChordsPageComponent },
  { path: 'chords/strumming', loadComponent: () => import('./chords/strum-page.component').then((m) => m.StrumPageComponent) },
  { path: 'chords/theory', loadComponent: () => import('./chords/theory-page.component').then((m) => m.TheoryPageComponent) },
  { path: 'chords/lines', loadComponent: () => import('./chords/lines-page.component').then((m) => m.LinesPageComponent) },
  { path: 'chords/shapes', loadComponent: () => import('./chords/shapes-page.component').then((m) => m.ShapesPageComponent) },
  { path: 'chords/melody', loadComponent: () => import('./chords/melody-page.component').then((m) => m.MelodyPageComponent) },
  { path: 'chords/ear', loadComponent: () => import('./chords/ear-page.component').then((m) => m.EarPageComponent) },
  { path: 'chords/learn', loadComponent: () => import('./chords/learn-page.component').then((m) => m.LearnPageComponent) },
  { path: 'chords/keys', loadComponent: () => import('./chords/keys-page.component').then((m) => m.KeysPageComponent) },
  { path: 'writing', loadComponent: () => import('./writing/writing-page.component').then((m) => m.WritingPageComponent) },
  { path: 'mix', component: MixPageComponent },
  { path: 'settings', component: SettingsPageComponent },
];
