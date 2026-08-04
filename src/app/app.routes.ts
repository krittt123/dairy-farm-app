import { Routes } from '@angular/router';
import { Lipovka } from './features/lipovka/lipovka';
import { UnderDevelopmentComponent } from './shared/under-development/under-development';

export const routes: Routes = [
  { path: '', redirectTo: 'lipovka', pathMatch: 'full' },
  { path: 'lipovka', component: Lipovka },
  { path: 'mzhf', component: UnderDevelopmentComponent },
  { path: 'help', component: UnderDevelopmentComponent },
  { path: '**', redirectTo: 'lipovka', pathMatch: 'full' },
];