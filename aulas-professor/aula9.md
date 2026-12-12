---
title: "Aula 9: Angular - RxJS e Operadores na Prática"
source: "https://professorfabio.site/step/angular/aula9.html"
author:
published:
created: 2026-12-12
description:
tags:
  - "clippings"
---
## O que é RxJS?

RxJS é uma biblioteca para trabalhar com **dados assíncronos** usando Observables.

Diferente de valores simples, um Observable pode emitir vários valores ao longo do tempo.

### Exemplo simples

```typescript
import { of } from 'rxjs';

of(1, 2, 3).subscribe(console.log);
```

## Transformando dados com operadores

No mundo real, raramente usamos Observable puro. Usamos operadores.

### map

```typescript
import { of, map } from 'rxjs';

of(1, 2, 3)
.pipe(map(v => v * 10))
.subscribe(console.log);
```

### filter

```typescript
import { of, filter } from 'rxjs';

of(1,2,3,4)
.pipe(filter(v => v % 2 === 0))
.subscribe(console.log);
```

### tap (debug)

```typescript
import { of, tap } from 'rxjs';

of(1,2,3)
.pipe(tap(v => console.log('antes:', v)))
.subscribe();
```

## Controlando eventos (debounceTime)

Evita execuções excessivas (muito usado em busca).

```typescript
debounceTime(500)
```

## Chamadas HTTP com switchMap

O **switchMap** cancela chamadas anteriores e mantém apenas a última.

```typescript
switchMap(termo => this.http.get(`/api?q=${termo}`))
```

## Passo a Passo: Busca com RxJS (caso real)

> **[Alterado]** Este passo a passo já está adaptado a este projeto. Diferente das aulas 7 e 8, aqui o **código do professor não compila** como está (veja as notas dos passos 2, 3 e 4), então os códigos abaixo são a versão corrigida. Tudo que mudou está marcado com **[Alterado]**.

### Passo 0 — Criar branch

A branch nova parte da **aula8-formularios**, que é onde você já está. No terminal, na raiz do repositório, execute:

```bash
git checkout -b aula9-rxjs-operadores
```

> **[Alterado]** Não precisa criar a branch no GitHub antes: o `git push -u` do último passo cria ela lá. Rode o comando **uma vez só**. Para conferir onde está: `git branch --show-current`.

### Passo 1 — Criar componente

```bash
cd minha-aplicacao-angular
ng g c pages/busca-produtos
```

> **[Alterado]** Só o `cd` é novo. O componente fica em `src/app/pages/busca-produtos/`.

### Passo 2 — Criar input reativo

Abra o arquivo `pages/busca-produtos/busca-produtos.ts`, apague tudo e cole:

```typescript
import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, switchMap, tap } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-busca-produtos',
  imports: [ReactiveFormsModule],
  templateUrl: './busca-produtos.html',
  styleUrl: './busca-produtos.css',
})
export class BuscaProdutos {
  campoBusca = new FormControl('');
  resultados = signal<any[]>([]);

  constructor(private http: HttpClient) {
    this.campoBusca.valueChanges
      .pipe(
        debounceTime(500),
        tap((valor) => console.log('Buscando:', valor)),
        switchMap((valor) =>
          this.http.get<any[]>(`https://fakestoreapi.com/products`)
        )
      )
      .subscribe((res) => {
        this.resultados.set(res);
      });
  }
}
```

> **[Alterado]** Três correções em relação ao código do professor. A lógica RxJS (`valueChanges`, `debounceTime`, `tap`, `switchMap`) é a mesma.
>
> - **`imports: [ReactiveFormsModule]`** no `@Component`. Sem isso o build falha com "Can't bind to 'formControl'". É o que o Passo 4 do professor queria dizer.
> - **`this.http.get<any[]>(...)`** com o `<any[]>`. Sem ele o TypeScript não aceita guardar a resposta numa lista (erro TS2696).
> - **`resultados` virou um signal** (`signal<any[]>([])` e `.set(res)`). Este projeto é Angular 22 sem zone.js: com a variável comum do original os dados chegam, mas a tela não atualiza. É o mesmo padrão "RxJS busca, Signal guarda" que o professor mostra no fim desta aula.

### Passo 3 — Template

Abra o arquivo `pages/busca-produtos/busca-produtos.html`, apague tudo e cole:

```markup
<h1>Busca de Produtos</h1>

<input [formControl]="campoBusca" placeholder="Digite para buscar..." />

<ul>
  @for (item of resultados(); track item.id) {
    <li>{{ item.title }}</li>
  }
</ul>
```

> **[Alterado]** No texto copiado da aula este passo veio quase vazio (o HTML se perdeu na cópia); recuperei o template na página original do professor. Duas mudanças: o `*ngFor` virou `@for`, como nas outras aulas, e a leitura é `resultados()` com parênteses, porque agora é um signal.

### Passo 4 — Importar módulos

> **[Alterado]** Nada a fazer neste passo.
>
> - O `ReactiveFormsModule` já entrou no `imports` do componente, no Passo 2.
> - O `HttpClientModule` é a forma antiga de ligar o HTTP. Este projeto já usa a forma atual, `provideHttpClient()`, no `app.config.ts` desde a aula 5.

### Passo 5 — Rota

Abra o arquivo `app.routes.ts`, **apague tudo** e cole o código abaixo:

```typescript
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'produtos',
    pathMatch: 'full',
  },
  {
    path: 'produtos',
    loadComponent: () =>
      import('./aula5/pages/lista-produtos/lista-produtos').then(
        (m) => m.ListaProdutos
      ),
  },
  {
    path: 'produto/:id',
    loadComponent: () =>
      import('./aula5/pages/detalhe-produto/detalhe-produto').then(
        (m) => m.DetalheProduto
      ),
  },
  {
    path: 'painel-adm',
    loadComponent: () =>
      import('./painel-adm/painel-adm').then(
        (m) => m.PainelAdm
      ),
    canActivate: [authGuard],
  },
  {
    path: 'componente-pai',
    loadComponent: () =>
      import('./pages/componente-pai/componente-pai').then(
        (m) => m.ComponentePai
      ),
  },
  {
    path: 'cadastro-usuario',
    loadComponent: () =>
      import('./pages/cadastro-usuario/cadastro-usuario').then(
        (m) => m.CadastroUsuario
      ),
  },
  {
    path: 'rxjs-busca',
    loadComponent: () =>
      import('./pages/busca-produtos/busca-produtos').then(
        (m) => m.BuscaProdutos
      ),
  },
  {
    path: '**',
    redirectTo: 'produtos',
  }
];
```

> **[Alterado]** O professor mostra só o bloco da rota `rxjs-busca`. Aqui está o arquivo inteiro, com esse bloco já encaixado antes do `**`. Em relação ao seu arquivo atual, só esse bloco é novo.

### Passo 6 — Rodar

Dentro da pasta `minha-aplicacao-angular`:

```bash
ng serve
```

Acesse:

```bash
http://localhost:4200/rxjs-busca
```

> **[Alterado]** Como testar, com o console aberto (F12 → Console):
>
> - A página abre com a lista **vazia**. A busca só dispara quando você digita.
> - Digite várias letras rápido: aparece só **um** "Buscando: ..." no console, meio segundo depois de parar de digitar. Esse é o `debounceTime(500)`.
> - A lista mostra **sempre os 20 produtos**, não importa o que você digite. Não é erro seu: o código do professor não usa o texto digitado na chamada, ele só demonstra o fluxo. O filtro de verdade é o dever de casa.

### O que foi usado aqui?

- **valueChanges** → escuta input
- **debounceTime** → evita excesso
- **tap** → debug
- **switchMap** → chamada HTTP segura

### Último Passo - Subindo para o Git

> **[Alterado]** O professor não colocou este passo nesta aula; segue o mesmo padrão das anteriores. Na raiz do repositório:

```bash
cd ..
git add .
git commit -m "aula 9 rxjs operadores"
git push -u origin aula9-rxjs-operadores
```

## Resumo

- RxJS é essencial para Angular
- Observables representam fluxos de dados
- Operadores transformam e controlam esses fluxos
- debounceTime + switchMap = padrão de mercado

## Signals vs RxJS — Quando usar cada um?

Com as versões mais recentes do Angular, surgiu uma dúvida muito comum:

**Signals substituem RxJS?**

**Resposta curta: NÃO.**

Eles resolvem problemas diferentes e, na prática, são usados juntos.

### Diferença principal

| Signals | RxJS |
| --- | --- |
| Estado local e reatividade simples | Fluxos assíncronos complexos |
| Mais simples e direto | Mais poderoso e flexível |
| Atualização automática | Baseado em streams |

### Quando usar Signals

- Estado de UI (contador, toggle, loading)
- Dados locais de um componente
- Substituir variáveis simples
- Reatividade direta sem complexidade

```typescript
contador = signal(0);

incrementar() {
  this.contador.update(v => v + 1);
}
```

### Quando usar RxJS

- Chamadas HTTP
- Eventos (input, scroll, clique)
- Fluxos assíncronos complexos
- Combinar múltiplas fontes de dados

```typescript
this.campoBusca.valueChanges.pipe(
  debounceTime(300),
  switchMap(valor => this.http.get(`/api?q=${valor}`))
);
```

### Comparação prática

Imagine um campo de busca:

- **Signal:** guarda o valor atual
- **RxJS:** controla o fluxo de busca (tempo, requisições, etc)

### Usando os dois juntos

Em aplicações reais, é comum usar RxJS para buscar dados e Signals para armazenar o estado.

```typescript
resultados = signal([]);

this.campoBusca.valueChanges.pipe(
  debounceTime(300),
  switchMap(valor => this.http.get(`/api?q=${valor}`))
).subscribe(res => {
  this.resultados.set(res);
});
```

### Resumo prático

- Signals = estado simples
- RxJS = fluxo assíncrono
- Signals não substituem RxJS
- RxJS não substitui Signals
- Os dois juntos = arquitetura moderna Angular

## Dever de Casa

### Criar busca com filtro local

Use `debounceTime`, `map` e `filter` para filtrar uma lista local de produtos.

> **[Alterado]** O trecho original do professor não compila neste projeto e não usa o `filter` que o enunciado pede. Trecho original, só para referência:
>
> ```typescript
> this.campoBusca.valueChanges.pipe(
> debounceTime(300),
> map(valor => valor.toLowerCase()),
> map(valor =>
> this.lista.filter(item =>
> item.nome.toLowerCase().includes(valor)
> )
> )
> ).subscribe(res => this.resultados = res);
> ```
>
> Os problemas:
>
> - `valor.toLowerCase()` dá erro "'valor' is possibly 'null'", porque o valor de um `FormControl` pode ser nulo. O `filter` do RxJS resolve isso, e é onde ele entra no dever.
> - `this.resultados = res` não atualiza a tela (mesmo motivo do Passo 2). Precisa ser signal.
>
> Versão corrigida do trecho, que vai dentro do `constructor()`:

```typescript
this.campoBusca.valueChanges.pipe(
  debounceTime(300),
  filter((valor) => valor !== null),
  map((valor) => valor.toLowerCase()),
  map((valor) =>
    this.lista.filter((item) =>
      item.nome.toLowerCase().includes(valor)
    )
  )
).subscribe((res) => this.resultados.set(res));
```

> **[Alterado]** O que o componente precisa ter em volta desse trecho (o professor não mostra):
>
> - Criar o componente, por exemplo `ng g c pages/filtro-produtos`, e uma rota para ele no `app.routes.ts`, antes do `**`.
> - Imports no topo: `signal` de `@angular/core`; `FormControl` e `ReactiveFormsModule` de `@angular/forms`; `debounceTime`, `filter` e `map` de `rxjs`.
> - `imports: [ReactiveFormsModule]` no `@Component`.
> - Na classe:
>
> ```typescript
> campoBusca = new FormControl('');
> lista = [{ nome: 'Notebook' }, { nome: 'Mouse' }, { nome: 'Teclado' }];
> resultados = signal(this.lista);
> ```
>
> - No HTML, o mesmo formato do Passo 3, trocando para `track item.nome` e `{{ item.nome }}`.
>
> Cuidado com os dois `filter`: o de fora (`filter((valor) => ...)`) é o operador do RxJS e precisa do import; o de dentro (`this.lista.filter(...)`) é o método normal de listas do JavaScript.
