import { Routes } from '@angular/router';
import {GameInput} from './game-input/game-input';
import {GameOutput} from './game-output/game-output';

export const routes: Routes = [
  {path: 'input', component: GameInput},
  {path: 'output', component: GameOutput},
  {path: '', redirectTo: 'input', pathMatch: 'full'},
  {path: '**', redirectTo: 'input'}
];
