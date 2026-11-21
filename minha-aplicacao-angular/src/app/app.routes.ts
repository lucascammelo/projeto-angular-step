import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./aula4/pages/home/home').then(
        (m) => m.Home
      ),
  },
  {
    path: 'contato',
    loadComponent: () =>
      import('./aula4/pages/contato/contato').then(
        (m) => m.Contato
      ),
  },
  {
    path: 'produtos',
    loadComponent: () =>
      import('./aula4/pages/lista-produtos/lista-produtos').then(
        (m) => m.ListaProdutos
      ),
  },
  {
    path: 'produto/:id',
    loadComponent: () =>
      import('./aula4/pages/detalhe-produto/detalhe-produto').then(
        (m) => m.DetalheProduto
      ),
  },
  {
    path: '**',
    redirectTo: 'home', 
  }
];
