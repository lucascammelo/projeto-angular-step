---
title: "Aula 2 : Angular - Diretivas (Versão Atual)"
source: "https://professorfabio.site/step/angular/aula2.html"
author:
published:
created: 2026-11-21
description:
tags:
  - "clippings"
---
## Diretivas no Angular

### 1\. O que são diretivas?

Diretivas são instruções especiais do Angular usadas dentro do HTML para modificar a estrutura, a aparência ou o comportamento dos elementos da página.

Em outras palavras, as diretivas permitem que o Angular “faça algo” com um elemento HTML. Elas são muito importantes porque ajudam a deixar a interface dinâmica, isto é, capaz de reagir aos dados e às ações do usuário.

Em Angular moderno, parte das antigas diretivas estruturais evoluiu para uma nova forma chamada **control flow**, utilizando:

- **@if**
- **@for**
- **@switch**

Essas estruturas tornam o código mais legível e mais próximo da lógica de programação tradicional.

### 2\. Para que servem?

- Controlar exibição de elementos
- Renderizar listas
- Alterar estilos dinamicamente
- Controlar estados da interface

### 3\. Exemplos de diretivas

### Exemplo com @if

```typescript
@if (estaLogado) {
  <p>Usuário autenticado</p>
} @else {
  <p>Usuário não autenticado</p>
}
```

### Exemplo com @for

```typescript
// componente
produtos = [
  { id: 1, nome: 'Notebook' },
  { id: 2, nome: 'Teclado' },
  { id: 3, nome: 'Mouse' }
];

<ul>
  @for (produto of produtos; track produto.id) {
    <li>{{ produto.nome }}</li>
  } @empty {
    <li>Nenhum produto disponível</li>
  }
</ul>
```

### Exemplo com @switch

```typescript
@switch (perfil) {
  @case ('admin') {
    <p>Administrador</p>
  }
  @case ('cliente') {
    <p>Cliente</p>
  }
  @default {
    <p>Perfil desconhecido</p>
  }
}
```

### 5\. Diretivas de atributo

As diretivas de atributo alteram a aparência ou o comportamento de um elemento já existente, mas sem remover ou recriar esse elemento. As mais comuns são:

- **\[ngClass\]** → adiciona ou remove classes CSS
- **\[ngStyle\]** → aplica estilos inline dinamicamente

### Exemplo com ngClass

```markup
<p [ngClass]="{
  'online': estaLogado,
  'offline': !estaLogado
}">
  Status do usuário
</p>
```

### Exemplo com ngStyle

```markup
<p [ngStyle]="{
  'color': estaLogado ? 'green' : 'red'
}">
  Situação de acesso
</p>
```

## Hora de Praticar

### Passo 0 — Criar branch

Acesse novamente o repositório no GitHub e crie agora uma nova branch baseada na branch aula1-angular com o nome:

```bash
aula2-diretivas
```

No VsCode abra o terminal e coloque o código abaixo:

```bash
git fetch
git checkout -b aula2-diretivas
```

### Passo 1 — Criar componente

```bash
ng g c aula2
```

### Passo 2 — Código do componente

Entre em `aula2.ts` e substitua o conteúdo existente por este código abaixo:

```typescript
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aula2',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aula2.html',
  styleUrl: './aula2.css',
})
export class Aula2 {
  estaLogado = true;
  perfil = 'admin';

  produtos = [
    { id: 1, nome: 'Notebook' },
    { id: 2, nome: 'Teclado' },
    { id: 3, nome: 'Mouse' },
  ];

  alternarLogin() {
    this.estaLogado = !this.estaLogado;
  }
}
```

### Passo 3 — Template

Agora entre em `aula2.html` e substitua o conteúdo existente por este código abaixo:

```markup
@if (estaLogado) {
  <p>Logado</p>
} @else {
  <p>Não logado</p>
}

<button (click)="alternarLogin()">
  Alternar
</button>

<ul>
  @for (produto of produtos; track produto.id) {
    <li>{{ produto.nome }}</li>
  }
</ul>

@switch (perfil) {
  @case ('admin') {
    <p>Admin</p>
  }
  @default {
    <p>Outro</p>
  }
}

<p [ngClass]="{ 'logado': estaLogado }">
  Classe dinâmica
</p>
```

### Passo 4 - Adicionando estilo ao componente

Entre em `aula2.css` e substitua o conteúdo existente por este código abaixo:

```
.logado {
  color: green;
}
```

### Passo 5 — Usar no app

Entre em `app.ts` e insira o componente `Aula2` na parte de imports tal como no código abaixo.

```typescript
import { Component, signal } from '@angular/core';
import { Aula2 } from './aula2/aula2';
@Component({
  selector: 'app-root',
  imports: [Aula2],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('minha-aplicacao-angular');
}
```

Agora precisamos importá-lo no arquivo principal da aplicação caso queiramos usá-lo dentro do template do `app.html`. Logo, devemos acesar o arquivo `app.html`, apagar o conteúdo atual dentro dele e insirir este:

```markup
<app-aula2></app-aula2>
```

### Passo 6 — Rodar

```bash
ng s
```

### Último passo — Git

```bash
git add .
git commit -m "aula 2 diretivas"
git push
```

## Dever de Casa

### Criar um for dentro do componente painel-adm

Crie `for` dentro do componente `painel-adm` para renderizar uma lista de usuários fictícios

Não se esqueça de usar o `interface` do TypeScript para tipar o array de usuários

**Obs**: Não se esqueça de subir as alterações para o Git na branch dessa aula após terminar o dever

**Gabarito:**

**1\. Componente: `painel-adm.ts`**

```typescript
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

@Component({
  selector: 'app-painel-adm',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './painel-adm.html',
  styleUrl: './painel-adm.css'
})
export class PainelAdm implements {
  usuarios: Usuario[] = [
    { id: 1, nome: 'Alice', email: 'alice@example.com' },
    { id: 2, nome: 'Bob', email: 'bob@example.com' },
    { id: 3, nome: 'Charlie', email: 'charlie@example.com' }
  ];
}
```

**2\. Template: `painel-adm.html`**

```markup
<h2>Lista de Usuários</h2>
<ul>
  @for (usuario of usuarios; track usuario.id) {
    <li>
      <strong>{{ usuario.nome }}</strong> - {{ usuario.email }}
    </li>
  } @empty {
    <li>Nenhum usuário encontrado</li>
  }
</ul>
```