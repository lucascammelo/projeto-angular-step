# Aula 2: Diretivas e Control Flow (versão explicada)

> Versão didática da [Aula 2 do professor](../aulas-professor/aula2.md), já com os nomes e pastas **do seu projeto**.
> Branch: `aula2-diretivas` · Código em `src/app/aula2/`

---

## 1. A ideia em uma frase

Até agora o HTML só **mostrava** coisas. Nesta aula ele passa a **decidir**: mostrar ou esconder (`@if`), repetir (`@for`), escolher entre opções (`@switch`) e mudar a aparência conforme os dados (`ngClass` e `ngStyle`).

É como colocar `if`, `for` e `switch` de programação **dentro do HTML**.

---

## 2. As duas famílias

| Família | O que faz | Exemplos |
|---|---|---|
| **Control flow** (estruturais) | **cria ou remove** elementos da tela | `@if`, `@for`, `@switch` |
| **Diretivas de atributo** | **muda** um elemento que já existe (cor, classe, estilo) | `[ngClass]`, `[ngStyle]` |

> **Por que `@` e não `*ngIf`?** Versões antigas do Angular usavam `*ngIf` e `*ngFor`. O Angular moderno trocou por `@if` e `@for`, que são mais fáceis de ler. Você vai achar muito `*ngIf` em tutoriais antigos: é a mesma ideia.

---

## 3. Cada uma explicada

### `@if`: mostrar ou não

```html
<!-- Se estaLogado for true, mostra a 1ª parte. Se não, a do @else. -->
@if (estaLogado) {
  <p>Usuário autenticado</p>
} @else {
  <p>Usuário não autenticado</p>
}
```

O elemento que não aparece **não fica escondido: ele nem existe** na página.

### `@for`: repetir para cada item

```html
<ul>
  <!-- "para cada produto dentro de produtos, crie um <li>" -->
  @for (produto of produtos; track produto.id) {
    <li>{{ produto.nome }}</li>
  } @empty {
    <!-- só aparece se a lista estiver vazia -->
    <li>Nenhum produto disponível</li>
  }
</ul>
```

| Parte | Significado |
|---|---|
| `produto` | nome que você dá para **cada item** durante a repetição (pode ser qualquer nome) |
| `of produtos` | a **lista** que vai ser percorrida (variável do `.ts`) |
| `track produto.id` | **obrigatório**: algo único de cada item, para o Angular saber quem é quem quando a lista muda |
| `@empty` | opcional: o que mostrar se a lista estiver vazia |

### `@switch`: escolher entre várias opções

```html
<!-- olha o valor de "perfil" e mostra só o @case que bater -->
@switch (perfil) {
  @case ('admin')   { <p>Administrador</p> }
  @case ('cliente') { <p>Cliente</p> }
  @default          { <p>Perfil desconhecido</p> }   <!-- nenhum bateu -->
}
```

Use `@switch` em vez de vários `@if` seguidos quando é **uma variável com vários valores possíveis**.

### `[ngClass]`: liga e desliga classes CSS

```html
<!-- { 'nome-da-classe': condição } -->
<!-- se a condição for true, a classe é aplicada -->
<p [ngClass]="{ 'online': estaLogado, 'offline': !estaLogado }">
  Status do usuário
</p>
```

### `[ngStyle]`: estilo direto, calculado

```html
<!-- condição ? valorSeVerdadeiro : valorSeFalso   (operador ternário) -->
<p [ngStyle]="{ 'color': estaLogado ? 'green' : 'red' }">
  Situação de acesso
</p>
```

> **`ngClass` x `ngStyle`:** prefira `ngClass`, porque o estilo fica organizado no `.css`. Use `ngStyle` para valores que só existem em tempo real (ex: uma largura calculada).
>
> ⚠️ `ngClass` e `ngStyle` precisam de **`CommonModule`** no `imports` do componente. Os `@if`, `@for` e `@switch` não precisam de nada.

---

## 4. Passo a passo

### Passo 0: branch

```bash
git fetch
git checkout -b aula2-diretivas
```

### Passo 1: criar o componente

```bash
ng g c aula2
```

> Aqui o componente se chama `aula2` mesmo, e fica em `src/app/aula2/`.

### Passo 2: a lógica (`aula2.ts`)

```ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aula2',
  imports: [CommonModule],   // ← necessário para o [ngClass]
  templateUrl: './aula2.html',
  styleUrl: './aula2.css',
})
export class Aula2 {
  estaLogado = true;     // usado no @if e no [ngClass]
  perfil = 'admin';      // usado no @switch

  // usado no @for. Cada item tem id (para o track) e nome (para mostrar)
  produtos = [
    { id: 1, nome: 'Notebook' },
    { id: 2, nome: 'Teclado' },
    { id: 3, nome: 'Mouse' },
  ];

  // ! = "o contrário de". true vira false, false vira true.
  alternarLogin() {
    this.estaLogado = !this.estaLogado;
  }
}
```

### Passo 3: o template (`aula2.html`)

```html
<!-- muda o texto conforme estaLogado -->
@if (estaLogado) {
  <p>Logado</p>
} @else {
  <p>Não logado</p>
}

<!-- cada clique inverte estaLogado, e o @if acima reage sozinho -->
<button (click)="alternarLogin()">Alternar</button>

<!-- um <li> para cada produto -->
<ul>
  @for (produto of produtos; track produto.id) {
    <li>{{ produto.nome }}</li>
  }
</ul>

<!-- perfil = 'admin', então mostra "Admin" -->
@switch (perfil) {
  @case ('admin') { <p>Admin</p> }
  @default        { <p>Outro</p> }
}

<!-- fica verde quando logado (classe .logado do css) -->
<p [ngClass]="{ 'logado': estaLogado }">Classe dinâmica</p>
```

### Passo 4: o estilo (`aula2.css`)

```css
.logado {
  color: green;
}
```

### Passo 5: colocar na tela

```ts
// app.ts
import { Aula2 } from './aula2/aula2';

@Component({
  selector: 'app-root',
  imports: [Aula2],
  ...
})
export class App {}
```

```html
<!-- app.html -->
<app-aula2></app-aula2>
```

### Passo 6: testar

```bash
ng s
```

Clique em **Alternar** e veja duas coisas mudando ao mesmo tempo: o texto "Logado"/"Não logado" e a cor verde do último parágrafo. As duas dependem da mesma variável.

### Passo 7: Git

```bash
git add .
git commit -m "aula 2 diretivas"
git push
```

---

## 5. Exemplo extra do professor: `@for` direto no `App`

Você testou o `@for` direto no componente raiz:

```ts
// app.ts
export class App {
  produtos = [
    { id: 1, nome: 'computador' },
    { id: 2, nome: 'mouse' },
    { id: 3, nome: 'fone' },
  ];
}
```

```html
<!-- app.html -->
<ul>
  @for (item of produtos; track item.id) {
    <li>{{ item.nome }}</li>
  }
</ul>
```

Repare que aqui cada item se chama `item`, e não `produto`. O nome é você quem escolhe.

> Se o `app.ts` tiver `Aula2` no `imports` mas o `app.html` não usar `<app-aula2>`, o Angular só **avisa** (`Aula2 is not used within the template`). Não é erro, mas é bom remover o que não está sendo usado.

---

## 6. Erros comuns

| Erro / sintoma | Causa | Solução |
|---|---|---|
| `Can't bind to 'ngClass' since it isn't a known property` | faltou `CommonModule` no `imports` | adicionar `CommonModule` |
| `@for loop must have a "track" expression` | esqueceu o `track` | `track item.id` |
| `Property 'x' does not exist on type 'never'` | lista vazia `[]` sem tipo | colocar itens ou tipar (veja a seção 7) |
| `@switch` não mostra nada | nenhum `@case` bateu e não tem `@default` | adicionar `@default` |

---

## 7. Dever de casa: `interface` para tipar a lista

Uma **interface** é um "molde" que diz **quais campos** cada objeto tem. Com ela, o TypeScript avisa se você esquecer um campo ou escrever errado.

```ts
// painel-adm/painel-adm.ts

// O molde: todo Usuario TEM que ter estes 3 campos, destes tipos.
interface Usuario {
  id: number;
  nome: string;
  email: string;
}

@Component({
  selector: 'app-painel-adm',
  imports: [],
  templateUrl: './painel-adm.html',
  styleUrl: './painel-adm.css',
})
export class PainelAdm {
  // Usuario[] = "uma lista de Usuario"
  usuarios: Usuario[] = [
    { id: 1, nome: 'Alice', email: 'alice@example.com' },
    { id: 2, nome: 'Bob', email: 'bob@example.com' },
    { id: 3, nome: 'Charlie', email: 'charlie@example.com' },
  ];
}
```

```html
<!-- painel-adm/painel-adm.html -->
<h2>Lista de Usuários</h2>
<ul>
  @for (usuario of usuarios; track usuario.id) {
    <li><strong>{{ usuario.nome }}</strong> - {{ usuario.email }}</li>
  } @empty {
    <li>Nenhum usuário encontrado</li>
  }
</ul>
```

> ⚠️ O gabarito do professor tem `export class PainelAdm implements {`. Esse `implements` **sozinho dá erro de sintaxe**. Use só `export class PainelAdm {`.

**Bônus:** com uma interface, até uma lista vazia funciona: `usuarios: Usuario[] = []`. O TypeScript já sabe o formato dos itens, e o erro `never` não aparece.

---

## 8. Cola rápida

```
@if (cond) { } @else { }                 → mostra ou não
@for (x of lista; track x.id) { } @empty → repete
@switch (v) { @case ('a') { } @default { } } → escolhe
[ngClass]="{ 'classe': cond }"           → liga/desliga classe   (CommonModule)
[ngStyle]="{ 'color': cond ? 'a' : 'b' }" → estilo calculado      (CommonModule)
interface Nome { campo: tipo; }          → molde dos objetos
```
