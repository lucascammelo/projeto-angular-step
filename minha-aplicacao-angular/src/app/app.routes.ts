import { Routes } from '@angular/router';
import { ListaProdutos } from './aula5/pages/lista-produtos/lista-produtos';
import { DetalheProduto } from './aula5/pages/detalhe-produto/detalhe-produto';

export const routes: Routes = [
  { path: '', component: ListaProdutos },
  { path: 'produto/:id', component: DetalheProduto },
];