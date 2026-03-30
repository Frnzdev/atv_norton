import { Routes } from '@angular/router';
import { Cadastro } from './cadastro/cadastro';
import { Vitrine } from './vitrine/vitrine';

export const routes: Routes = [
  { path: '', component: Vitrine },
  { path: 'cadastro', component: Cadastro },
];
